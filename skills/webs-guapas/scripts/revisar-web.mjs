#!/usr/bin/env node
// Revisa una web en varios tamaños: guarda capturas y busca fallos objetivos.
// Uso (desde la carpeta del proyecto):
//   node revisar-web.mjs http://localhost:5173 [más direcciones] [--salida carpeta]
// Requiere Playwright en el proyecto: npm install -D playwright

import { createRequire } from 'node:module'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const TAMANOS = [
  { nombre: 'movil-360', width: 360, height: 740, movil: true },
  { nombre: 'movil-390', width: 390, height: 844, movil: true },
  { nombre: 'movil-390-quieto', width: 390, height: 844, movil: true, quieto: true },
  { nombre: 'tablet-820', width: 820, height: 1180, movil: true },
  { nombre: 'portatil-1024', width: 1024, height: 768, movil: false },
  { nombre: 'escritorio-1440', width: 1440, height: 900, movil: false },
]

// Las capturas muy altas se encogen al abrirlas y no se leen: la página se guarda en tramos.
const ALTO_TRAMO = 1400
const MAX_TRAMOS = 15

const args = process.argv.slice(2)
let salida = 'revision-web'
const urls = []
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--salida') {
    salida = args[++i]
    if (!salida) salir('Falta la carpeta después de --salida')
  } else if (args[i].startsWith('--')) salir(`Opción desconocida: ${args[i]}`)
  else urls.push(args[i])
}
if (!urls.length) salir('Uso: node revisar-web.mjs <dirección> [más direcciones] [--salida carpeta]')
for (const u of urls) {
  if (!URL.canParse(u) || !/^(https?|file):$/.test(new URL(u).protocol)) {
    salir(`Dirección no válida: ${u} (debe empezar por http://, https:// o file://)`)
  }
}

function salir(mensaje) {
  console.error(mensaje)
  process.exit(2)
}

// Playwright se busca en el proyecto que se revisa, no junto a este script.
async function cargarPlaywright() {
  const requerir = createRequire(join(process.cwd(), 'noop.js'))
  for (const paquete of ['playwright', '@playwright/test', 'playwright-core']) {
    try {
      return requerir(paquete)
    } catch (e) {
      if (e.code !== 'MODULE_NOT_FOUND') throw e
    }
  }
  salir('No encuentro Playwright en esta carpeta. Ejecuta aquí: npm install -D playwright')
}

async function abrirNavegador(chromium) {
  const errores = []
  for (const channel of ['chrome', 'msedge', undefined]) {
    try {
      return await chromium.launch({ channel })
    } catch (e) {
      errores.push(String(e.message).split('\n')[0])
    }
  }
  salir(`No he podido abrir ningún navegador. Prueba: npx playwright install chromium\n${errores.join('\n')}`)
}

// Se ejecuta dentro de la página.
function inspeccionar(esMovil) {
  const graves = []
  const avisos = []
  const describe = (el) => {
    const id = el.id ? `#${el.id}` : ''
    const clase = typeof el.className === 'string' && el.className.trim()
      ? `.${el.className.trim().split(/\s+/).slice(0, 2).join('.')}` : ''
    const texto = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30)
    return `<${el.tagName.toLowerCase()}${id}${clase}>${texto ? ` «${texto}»` : ''}`
  }
  const lista = (els) => els.slice(0, 5).map(describe).join(', ') + (els.length > 5 ? ` y ${els.length - 5} más` : '')
  const seVe = (el) => {
    const r = el.getBoundingClientRect()
    return r.width > 0 && r.height > 0 && el.checkVisibility({ visibilityProperty: true })
  }

  const ancho = document.documentElement.clientWidth
  const sobra = document.documentElement.scrollWidth - ancho
  if (sobra > 1) {
    const culpables = [...document.body.querySelectorAll('*')].filter((el) => {
      const r = el.getBoundingClientRect()
      return r.width > 0 && r.right > ancho + 1
    })
    graves.push(`Scroll horizontal: sobran ${sobra}px. Posibles causas: ${lista(culpables)}`)
  }

  const imgs = [...document.images]
  const rotas = imgs.filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src'))
  if (rotas.length) graves.push(`Imágenes rotas: ${rotas.map((i) => i.getAttribute('src')).join(', ')}`)
  const sinAlt = imgs.filter((i) => !i.hasAttribute('alt'))
  if (sinAlt.length) graves.push(`Imágenes sin alt: ${sinAlt.map((i) => i.getAttribute('src')).join(', ')}`)

  if (!document.title.trim()) graves.push('Falta el título de la página (<title>)')
  if (!document.documentElement.lang) graves.push('Falta el idioma: <html lang="es">')
  if (!document.querySelector('meta[name="viewport"]')) graves.push('Falta <meta name="viewport">')
  if (!document.querySelector('meta[name="description"]')?.content.trim()) avisos.push('Falta la descripción (<meta name="description">)')
  if (!document.querySelector('link[rel~="icon"]')) avisos.push('Falta el favicon')
  const h1 = document.querySelectorAll('h1').length
  if (h1 !== 1) avisos.push(`Hay ${h1} títulos h1; lo normal es uno`)

  const campos = [...document.querySelectorAll('input:not([type=hidden],[type=submit],[type=button],[type=reset],[type=image]), select, textarea')]
    .filter((c) => seVe(c) && !c.labels?.length && !c.getAttribute('aria-label') && !c.getAttribute('aria-labelledby') && !c.title)
  if (campos.length) graves.push(`Campos sin etiqueta: ${lista(campos)}`)

  const pulsables = [...document.querySelectorAll('a[href], button, [role=button]')].filter(seVe)
  const sinNombre = pulsables.filter((el) => !el.textContent.trim() && !el.getAttribute('aria-label')
    && !el.getAttribute('aria-labelledby') && !el.title && !el.querySelector('img[alt]:not([alt=""]), svg title, [aria-label]'))
  if (sinNombre.length) graves.push(`Botones o enlaces sin nombre: ${lista(sinNombre)}`)

  if (esMovil) {
    // Los enlaces dentro de un párrafo quedan fuera: su tamaño lo marca el texto.
    const pequenos = pulsables.filter((el) => {
      if (el.closest('p, li p') && getComputedStyle(el).display === 'inline') return false
      const r = el.getBoundingClientRect()
      return r.width < 24 || r.height < 24
    })
    if (pequenos.length) avisos.push(`Zonas táctiles de menos de 24px: ${lista(pequenos)}`)
  }

  const invisibles = [...document.querySelectorAll('h1, h2, h3, p, img')].filter((el) => {
    const r = el.getBoundingClientRect()
    if (!r.width || !r.height || el.closest('[aria-hidden=true], dialog, [inert]')) return false
    for (let n = el; n; n = n.parentElement) if (Number(getComputedStyle(n).opacity) < 0.05) return true
    return false
  })
  if (invisibles.length) avisos.push(`Contenido que sigue transparente tras recorrer la página: ${lista(invisibles)}`)

  // Texto montado sobre un titular. Se recorta el alto de cada línea porque su caja es mayor que las letras.
  const lineas = (el) => {
    const rango = document.createRange()
    rango.selectNodeContents(el)
    return [...rango.getClientRects()].filter((r) => r.width > 2 && r.height > 2)
      .map((r) => ({ l: r.left, r: r.right, t: r.top + r.height * 0.25, b: r.bottom - r.height * 0.25 }))
  }
  const flotante = (el) => {
    for (let n = el; n; n = n.parentElement) if (/fixed|sticky/.test(getComputedStyle(n).position)) return true
    return false
  }
  const textos = [...document.querySelectorAll('h1, h2, h3, p, li, a, button, label')]
    .filter((el) => el.textContent.trim() && seVe(el) && !el.closest('[aria-hidden=true]') && !flotante(el))
    .map((el) => ({ el, cajas: lineas(el) }))
  const montados = []
  for (const a of textos.filter((x) => /^H[12]$/.test(x.el.tagName))) {
    for (const b of textos) {
      if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue
      if (a.cajas.some((p) => b.cajas.some((q) => p.l < q.r - 1 && q.l < p.r - 1 && p.t < q.b - 1 && q.t < p.b - 1))) montados.push(b.el)
    }
  }
  if (montados.length) avisos.push(`Texto que parece montado sobre un titular (míralo en la captura): ${lista([...new Set(montados)])}`)

  return { graves, avisos }
}

async function recorrer(page) {
  await page.evaluate(async () => {
    const espera = (ms) => new Promise((r) => setTimeout(r, ms))
    const paso = Math.round(innerHeight * 0.7)
    // Tope de pasos por si la página crece sin fin.
    for (let y = 0, n = 0; y < document.documentElement.scrollHeight && n < 80; y += paso, n++) {
      scrollTo({ top: y, behavior: 'instant' })
      await espera(120)
    }
    await espera(500)
  })
}

const { chromium } = await cargarPlaywright()
const navegador = await abrirNavegador(chromium)
mkdirSync(salida, { recursive: true })
const informe = []

for (const [n, url] of urls.entries()) {
  const ruta = new URL(url).pathname.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(-40) || 'inicio'
  const base = urls.length > 1 ? `${n + 1}-${ruta}` : ruta

  // Los tamaños de una misma página se revisan a la vez; las páginas, de una en una.
  const resultados = TAMANOS.map((t) => ({ url, tamano: t.nombre, graves: [], avisos: [], capturas: [] }))
  informe.push(...resultados)
  await Promise.all(TAMANOS.map(async (t, i) => {
    const resultado = resultados[i]
    const contexto = await navegador.newContext({
      viewport: { width: t.width, height: t.height },
      deviceScaleFactor: 1,
      isMobile: t.movil,
      hasTouch: t.movil,
      reducedMotion: t.quieto ? 'reduce' : 'no-preference',
    })
    const page = await contexto.newPage()
    const consola = new Set()
    const red = new Set()
    page.on('console', (m) => {
      // Los recursos que fallan ya se recogen aparte, con su dirección.
      if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) consola.add(m.text().slice(0, 300))
    })
    page.on('pageerror', (e) => consola.add(String(e.message).slice(0, 300)))
    page.on('response', (r) => {
      if (r.status() >= 400 && !r.url().endsWith('/favicon.ico')) red.add(`${r.status()} ${r.url()}`)
    })
    page.on('requestfailed', (r) => {
      const motivo = r.failure()?.errorText ?? ''
      if (!motivo.includes('ERR_ABORTED')) red.add(`${motivo} ${r.url()}`)
    })

    try {
      const respuesta = await page.goto(url, { waitUntil: 'load', timeout: 30_000 })
      if (respuesta && respuesta.status() >= 400) resultado.graves.push(`La página responde ${respuesta.status()}`)
      await page.waitForTimeout(1500)
      const primera = join(salida, `${base}--${t.nombre}--pantalla.png`)
      await page.screenshot({ path: primera })

      await recorrer(page)
      const datos = await page.evaluate(inspeccionar, t.movil)
      resultado.graves.push(...datos.graves)
      resultado.avisos.push(...datos.avisos)

      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
      await page.waitForTimeout(400)
      resultado.capturas.push(primera)
      const alto = await page.evaluate(() => document.documentElement.scrollHeight)
      const tramos = Math.min(Math.ceil(alto / ALTO_TRAMO), MAX_TRAMOS)
      if (alto > ALTO_TRAMO * MAX_TRAMOS) resultado.avisos.push(`Página muy larga (${alto}px): las capturas solo llegan a ${ALTO_TRAMO * MAX_TRAMOS}px`)
      for (let k = 0; k < tramos; k++) {
        const tramo = join(salida, `${base}--${t.nombre}--tramo-${String(k + 1).padStart(2, '0')}.png`)
        const y = k * ALTO_TRAMO
        await page.screenshot({
          path: tramo,
          fullPage: true,
          clip: { x: 0, y, width: t.width, height: Math.min(ALTO_TRAMO, alto - y) },
        })
        resultado.capturas.push(tramo)
      }
    } catch (e) {
      resultado.graves.push(`No se ha podido revisar: ${String(e.message).split('\n')[0]}`)
    }
    if (consola.size) resultado.graves.push(`Errores de consola: ${[...consola].join(' | ')}`)
    if (red.size) resultado.graves.push(`Recursos que fallan: ${[...red].join(' | ')}`)
    await contexto.close()
  }))
}
await navegador.close()

let graves = 0
let avisos = 0
for (const r of informe) {
  graves += r.graves.length
  avisos += r.avisos.length
  console.log(`\n${r.url}  [${r.tamano}]`)
  for (const g of r.graves) console.log(`  FALLO  ${g}`)
  for (const a of r.avisos) console.log(`  aviso  ${a}`)
  if (!r.graves.length && !r.avisos.length) console.log('  sin fallos detectados')
}
writeFileSync(join(salida, 'informe.json'), JSON.stringify(informe, null, 2))
console.log(`\n${graves} fallos y ${avisos} avisos. Capturas e informe en: ${resolve(salida)}`)
console.log('Ahora abre las capturas y míralas: este script no sabe si la web es bonita.')
process.exit(graves ? 1 : 0)
