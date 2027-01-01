# Revisión antes de entregar

## 1. Pasar el revisor

`scripts/revisar-web.mjs` abre la web en cinco tamaños (uno de ellos, también con movimiento reducido), guarda capturas y busca fallos objetivos. Necesita
Playwright instalado **en el proyecto que revisas**:

```bash
npm install -D playwright
```

Usa el Chrome o el Edge que ya tenga el ordenador. Si no hay ninguno: `npx playwright install chromium`.

Arranca la web con `npm run dev` (Vite) o `npx serve .` (HTML suelto). Revísala por `http://` y no abriendo el
archivo: con `file://` el navegador bloquea fuentes y módulos y salen fallos falsos. Desde la carpeta del proyecto:

```bash
node <carpeta-de-la-skill>/scripts/revisar-web.mjs http://localhost:5173
```

Opciones: añade más direcciones para revisar varias páginas y `--salida carpeta` para elegir dónde se guarda
(por defecto, `revision-web/`; no la subas a git).

Comprueba: scroll horizontal, errores de consola, recursos que no cargan, imágenes rotas o sin `alt`, título,
descripción, idioma, `h1`, campos sin etiqueta, botones y enlaces sin nombre, zonas táctiles de menos de 24 px en móvil,
contenido que sigue invisible tras recorrer la página
y texto montado sobre un titular. Termina con error si hay fallos graves.

**No juzga si es bonita ni mide el contraste.** Eso te toca a ti.

## 2. Mirar las capturas

`pantalla` es lo primero que se ve (puede pillar una animación a medias); los `tramo` son la página entera por
partes; `quieto` es con movimiento reducido. Contesta con sinceridad:

1. ¿Qué se ve primero? ¿Es lo que debería?
2. En la primera pantalla del móvil, ¿se entiende qué es y qué hacer?
3. Entrecerrando los ojos, ¿hay jerarquía o todo pesa igual?
4. ¿Hay huecos muertos, textos cortados, palabras sueltas o líneas demasiado largas?
5. Si quitas el logo, ¿podría ser la web de cualquiera?
6. ¿Qué elemento sobra? Quítalo.

Para una crítica más a fondo, usa la skill `design-critique`. Arregla lo peor y vuelve a capturar.

## 3. Usarla como una persona

- Recorre la web solo con el teclado: se ve dónde estás, Escape cierra y el foco vuelve a su sitio.
- Envía los formularios vacíos, mal y bien. Comprueba que el envío correcto **llega** a su destino.
- Pulsa todos los botones y enlaces. Recarga en una ruta interior.
- Activa el movimiento reducido y comprueba que no falta contenido.
- Amplía al 200 %.
- Mide el contraste de texto, botones y texto sobre imágenes (skill `accessibility-review`).

## 4. Rendimiento

Si hay compilación, mide esa y no el modo de desarrollo: `npm run build` y `npm run preview`.

Objetivos en móvil: LCP menor de 2,5 s, CLS menor de 0,1, INP menor de 200 ms. Lo que más suele mejorar, por
orden: imágenes demasiado grandes, JavaScript que se puede cargar después (3D, mapas), fuentes de más y scripts
de terceros.

## 5. Antes de darla por terminada

- [ ] La compilación y los tests, si los hay, pasan sin errores
- [ ] Revisor sin fallos y capturas miradas en móvil y escritorio
- [ ] Título, descripción, favicon e imagen para redes
- [ ] Sin textos de relleno; los datos inventados, avisados
- [ ] Sin claves en el código; `.env` en `.gitignore` y `.env.example` con valores ficticios
- [ ] Si recoge datos personales: aviso de privacidad y solo los datos necesarios
- [ ] README con cómo arrancarla

Al entregar, di qué has comprobado y qué no. «No he podido probarlo en un iPhone real» es útil; «todo perfecto»
sin haberlo mirado, no.
