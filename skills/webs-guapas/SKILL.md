---
name: webs-guapas
description: Proceso completo para crear o rediseñar webs con aspecto de estudio profesional (dirección visual, tipografía, color, animación, 3D, responsive, accesibilidad, revisión con capturas y publicación). Úsala SIEMPRE que el usuario pida una web, página, landing, portfolio, tienda, panel, interfaz o componente visual, o diga cosas como "hazme una web", "que quede guapa", "que no parezca hecha con IA", "mejora el diseño", "ponle animaciones" o "hazla en 3D", aunque no mencione esta skill. Also use it for building or restyling any website, landing page, UI or front-end in any language.
---

# Webs guapas

Esta skill dirige el trabajo de principio a fin y te dice qué otra skill o guía abrir en cada fase. El objetivo
es una web que parezca encargada a un buen estudio: con una idea propia, acabada hasta el detalle y que funciona.

Las webs hechas con IA se reconocen porque se saltan dos pasos: decidir una dirección visual **antes** de
escribir código y **mirar** el resultado después. No te saltes ninguno de los dos.

Responde en el idioma del usuario. Puede que no sepa programar: haz tú el trabajo técnico, explica en lenguaje
sencillo y da comandos completos indicando en qué carpeta se ejecutan.

## Mapa: qué abrir y cuándo

Lee solo lo que necesite la tarea.

| Necesitas | Abre |
|---|---|
| Elegir estilo, colores, tipografía y composición | `references/direccion-visual.md` y la skill `frontend-design` |
| Animaciones, scroll, microinteracciones | `references/animacion.md` |
| 3D con React (React Three Fiber) y reglas de rendimiento 3D | `references/3d.md` |
| 3D con three.js puro: escena, modelos GLB, luces y materiales | skills `threejs-scene-setup`, `threejs-gltf-loading`, `threejs-materials-lighting` |
| Textos de botones, errores, estados vacíos | skill `ux-copy` |
| Tokens y componentes coherentes en webs de varias páginas | skill `design-system` |
| Revisar antes de entregar | `references/calidad.md`, y las skills `design-critique` y `accessibility-review` |
| Publicar en Vercel, Render, Netlify… | `references/publicar.md` |
| Pasar un diseño a otro programador | skill `design-handoff` |

Si dos guías se contradicen, manda este archivo. `design-critique` y `accessibility-review` úsalas como lista de
comprobación: no le entregues al usuario sus informes con tablas, salvo que los pida.

Las demás skills vienen en este mismo paquete, en inglés. Según cómo se instalara, pueden aparecer con prefijo
(`webs-guapas:frontend-design`). Si alguna no está disponible, sigue con las guías de `references/`.

## Proceso

### 1. Entender el encargo
Averigua qué es, para quién y qué debe hacer el visitante al llegar (llamar, comprar, reservar, apuntarse).
Si falta algo que cambiaría la web, pregúntalo en un solo mensaje, con un máximo de tres preguntas. El resto
decídelo tú y dilo en una línea. Si es un proyecto existente, lee primero su código y respeta lo que ya usa.

### 2. Decidir la dirección visual (antes de programar)
Abre `references/direccion-visual.md` y escribe un plan corto:

- **Idea**: una frase que solo valga para este proyecto.
- **Paleta**: 4–6 colores en hex, con su función.
- **Tipografía**: una o dos familias y su papel.
- **Composición**: un esquema rápido de la portada.
- **Momento estrella**: la única cosa que la gente recordará (una escena 3D, un titular gigante, una
  interacción). El resto acompaña en silencio.

Prueba de fuego: si cambias el nombre del negocio y el plan sirve igual para otro, es una plantilla. Rehazlo.
Enseña el plan al usuario en pocas líneas y sigue, salvo que haya pedido aprobarlo él.

### 3. Elegir tecnología
La más sencilla que cumpla:

| Proyecto | Opción por defecto |
|---|---|
| Una página, poco código | HTML + CSS + JS |
| Varias secciones, componentes o estado | Vite + React + TypeScript |
| Mucho contenido o SEO importante | Astro o Next.js |
| 3D protagonista | Vite + React Three Fiber, o three.js puro si no hay React |
| Cuentas, pagos o datos | Lo anterior más un backend real (funciones serverless, Supabase…) |

Instala dependencias solo dentro del proyecto y mira qué versión hay instalada antes de usar una API: cambian
entre versiones. Antes de crear archivos, comprueba que la carpeta no contiene otro proyecto.

### 4. Construir
- Empieza por los tokens (colores, tipografías, espacios, duraciones) como variables CSS, y úsalos siempre.
- Diseña para móvil y escritorio a la vez. En móvil se recompone; no basta con encogerlo todo.
- Textos reales y concretos. Si inventas datos (precios, opiniones, cifras), márcalos como ejemplo y avisa.
- Un teléfono o correo inventado puede ser de alguien real. Mientras sea de ejemplo, que el botón muestre un aviso
  en vez de llamar o abrir WhatsApp, y deja un único sitio donde cambiarlo.
- Todo lo que parezca funcionar tiene que funcionar. Un formulario que dice «enviado» sin enviar nada hace que
  el negocio pierda clientes sin enterarse. Si falta una clave o un servicio, deja la conexión preparada,
  muestra un error honesto y explica qué falta.
- Incluye los estados que se suelen olvidar: carga, error, vacío, éxito, foco, desactivado y la página 404.
- Imágenes, fuentes, iconos y modelos 3D con licencia que permita usarlos, guardados en el proyecto.

### 5. Mirar y corregir
Aquí se gana la mitad de la calidad. Arranca la web (`npm run dev` con Vite; `npx serve .` si es HTML suelto) y
pasa el revisor incluido con la dirección que te dé. Saca capturas de móvil a escritorio y busca fallos
objetivos (instrucciones en `references/calidad.md`):

```bash
node <carpeta-de-esta-skill>/scripts/revisar-web.mjs http://localhost:5173
```

**Abre las capturas y míralas.** Anota los tres puntos más flojos, arréglalos y repite. Haz al menos dos
vueltas: la primera versión casi nunca es la buena. Si no puedes abrir un navegador, dilo; no afirmes que lo
has comprobado visualmente.

### 6. Entregar
Cuenta, en corto: qué has hecho y dónde está, cómo abrirla (comandos y carpeta), qué has probado de verdad y
qué queda pendiente. No publiques nada, ni crees cuentas o servicios de pago, sin permiso explícito.

## Lo que delata a una web hecha con IA

Evítalo salvo que el encargo lo pida:

- Degradado morado-azul, fondo negro con un neón, o crema con serif y terracota.
- Titular centrado, subtítulo, dos botones y tres tarjetas iguales con icono.
- Una etiqueta en mayúsculas encima de cada título; una palabra del titular en otro color.
- El mismo radio y la misma sombra gris en todo.
- Todo aparece con fundido hacia arriba al hacer scroll.
- Aire de periódico con líneas finas, letra monoespaciada en datos pequeños, textos unidos con puntos medios
  («A · B · C») y una flecha «→» en cada botón.
- Emojis como iconos, cifras inventadas («+10.000 clientes») y opiniones falsas.
- Frases que valen para cualquiera: «Lleva tu negocio al siguiente nivel».

Si el usuario pide uno de estos estilos, hazlo y hazlo bien: su gusto manda sobre esta lista.

## Mínimos que siempre se cumplen

- Sin scroll horizontal desde 360 px; texto de lectura de 16 px o más.
- Contraste de 4,5:1 en texto normal y 3:1 en texto grande; foco visible; todo usable con teclado.
- `prefers-reduced-motion` respetado, y el contenido visible aunque falle el JavaScript de animación.
- Zonas táctiles de 44 × 44 px en lo principal y nunca menos de 24 px.
- Sin errores en la consola, y la compilación de producción sin fallos.
- Ninguna clave secreta en el código del navegador ni en git.
