# Animación

Cada animación debe responder a una pregunta: qué ha cambiado, adónde mirar o qué se puede tocar. Si no
responde a ninguna, sobra. Una secuencia bien dirigida luce más que veinte efectos sueltos.

## Qué herramienta usar

| Necesidad | Herramienta |
|---|---|
| Hover, foco, abrir y cerrar | CSS `transition` |
| Aparición sencilla al hacer scroll | `IntersectionObserver` + CSS |
| Entrar y salir componentes en React | `motion` |
| Secuencias, secciones fijadas, animación ligada al scroll | GSAP + ScrollTrigger |
| Cambio de página | View Transitions API, con navegación normal si no existe |
| Scroll suave | Lenis, solo si aporta. Comprueba teclado, anclas y móvil |

GSAP se puede usar gratis, también en webs comerciales, pero no es de código abierto: tiene licencia propia
(https://gsap.com/standard-license).

## Duraciones y curvas

| Acción | Duración |
|---|---|
| Respuesta a pulsar o pasar el ratón | 100–200 ms |
| Abrir menú, panel o acordeón | 200–350 ms |
| Entrada principal de la página | 600–1200 ms en total |

- Al entrar, `cubic-bezier(0.16, 1, 0.3, 1)`; al salir, más rápido que al entrar.
- Escalona los elementos de un grupo 40–80 ms. Con más de ocho, acorta el intervalo.
- Anima `transform` y `opacity`. Evita `width`, `height`, `top` y los desenfoques grandes: van a tirones.

## Movimiento reducido y contenido siempre visible

Hay gente que se marea con el movimiento. Y si el JavaScript falla, nada debe quedarse invisible: el estado
oculto solo se aplica cuando el script ya está en marcha.

```html
<script>document.documentElement.classList.add('js')</script>
```

```css
@media (prefers-reduced-motion: no-preference) {
  .js [data-aparece] { opacity: 0; transform: translateY(24px); }
  .js [data-aparece].visto {
    opacity: 1; transform: none;
    transition: opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1);
  }
}
```

```js
const vigia = new IntersectionObserver((entradas) => {
  for (const e of entradas) {
    if (!e.isIntersecting) continue
    e.target.classList.add('visto')
    vigia.unobserve(e.target)
  }
}, { threshold: 0.15 })
document.querySelectorAll('[data-aparece]').forEach((el) => vigia.observe(el))
```

Úsalo en dos o tres sitios escogidos. Aplicado a cada sección es justo el tópico que queremos evitar.

## GSAP en React

`useGSAP` limpia las animaciones al desmontar; sin él se acumulan y el scroll acaba roto.

```tsx
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function Proceso() {
  const seccion = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 800px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        scrollTrigger: {
          trigger: seccion.current,
          start: 'top top',
          end: '+=1800',
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      })
        .from('.pieza', { yPercent: 60, autoAlpha: 0, stagger: 0.2 })
        .to('.plano', { rotate: 0, scale: 1 }, '<')
    })
  }, { scope: seccion })

  return <section ref={seccion}>…</section>
}
```

- Instala `gsap` y `@gsap/react`.
- En móvil y con movimiento reducido se ve la sección normal, sin fijar.
- Llama a `ScrollTrigger.refresh()` cuando carguen fuentes o imágenes que cambien la altura.
- No pongas `transition` de CSS en una propiedad que también anima GSAP: se pelean.

## Con Lenis

Lenis y GSAP deben compartir reloj, o las secciones fijadas tiemblan:

```js
const lenis = new Lenis()
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((t) => lenis.raf(t * 1000))
gsap.ticker.lagSmoothing(0)
```

No lo actives con movimiento reducido y destrúyelo al desmontar.

## Microinteracciones que se notan

- El botón se hunde 1–2 px al pulsar y cambia a «Enviando…» sin cambiar de ancho.
- El menú crece desde el botón que lo abre (`transform-origin`).
- El error aparece junto al campo y el foco va a él.
- Los efectos de cursor son un añadido: detrás de `@media (hover: hover) and (pointer: fine)` y sin ocultar
  el cursor real en zonas de texto o formularios.

## Errores frecuentes

- Pantallas de carga falsas que retrasan una web que ya estaba lista.
- Secuestrar el scroll o bloquearlo durante la entrada.
- Vídeo o carrusel que se mueve solo, sin botón de pausa.
- Más de tres parpadeos por segundo: puede provocar crisis epilépticas.
- Texto partido en letras sin `aria-label` en el elemento padre: el lector de pantalla lo deletrea.
