# Dirección visual

Cómo decidir el aspecto de la web antes de programarla.

## 1. Saca la idea del propio tema

Haz una lista rápida de cosas del mundo del cliente: materiales, herramientas, luz, sonidos, documentos,
señales, jerga, formas. De ahí salen los colores, la tipografía y el momento estrella.

Estos ejemplos enseñan el salto de lo genérico a lo propio. No los copies, aunque el encargo coincida:

| Encargo | Salida genérica | Salida con idea |
|---|---|---|
| Taller de motos | Negro y rojo, foto de moto | Ficha de taller: piezas despiezadas que se montan al bajar |
| Panadería | Crema y serif | El día en horas: la página cambia de luz de las 5:00 a las 14:00 |
| Fisioterapeuta | Azul claro, icono de corazón | Una figura en la que tocas dónde te duele y te lleva al tratamiento |
| Servidor de juegos | Neón sobre negro | El mapa del servidor como navegación, con sus barrios |

Piensa tres ideas distintas y quédate con la más propia que puedas ejecutar **bien**. Una idea sencilla
acabada gana a una ambiciosa a medias.

## 2. Direcciones posibles

Son puntos de partida para no caer siempre en lo mismo. Mezcla, o inventa otra.

| Dirección | Le va bien a | Rasgos |
|---|---|---|
| Editorial | Estudios, moda, cultura | Tipografía enorme, retícula asimétrica, fotos grandes |
| Cinematográfica | Producto, juegos, eventos | Escena 3D o vídeo, luz dramática, poco texto |
| Técnica | Software, ingeniería | Datos reales visibles, diagramas, precisión |
| Táctil | Artesanía, comida, infantil | Texturas, formas irregulares, color saturado |
| Suiza | Arquitectura, consultoría | Retícula estricta, un solo color, mucho aire |
| Retro concreto | Música, bares, tiendas | Una época precisa (cartel de 1972, web de 1999), no «retro» en general |
| Lujo sobrio | Joyería, hoteles | Silencio, márgenes amplios, movimiento lento |
| Lúdica | Apps, niños, festivales | Física, arrastrar, personajes, sorpresas |

Si haces varias webs para la misma persona, cambia de dirección en cada una.

## 3. Color

- 4–6 colores con función: fondo, superficie, texto, texto secundario, acento y, si hace falta, estado.
- Reparto orientativo: 70 % base, 20 % apoyo, 10 % acento. El acento se reserva para lo que se pulsa.
- Tiñe ligeramente los grises hacia el color de la marca; un gris neutro puro suele quedar ajeno.
- `oklch()` permite hacer escalas parejas cambiando solo la luminosidad.
- Comprueba el contraste con números, no a ojo. Sobre foto o vídeo, asegura el texto con un velo o una zona lisa.
- El modo oscuro no es invertir: baja la saturación y separa planos con luminosidad, no con sombras.

```css
:root {
  --fondo: oklch(97% 0.012 95);
  --superficie: oklch(93% 0.02 95);
  --texto: oklch(22% 0.03 260);
  --texto-suave: oklch(45% 0.03 260);
  --acento: oklch(58% 0.19 35);
  --sobre-acento: oklch(99% 0.01 95);
}
```

(Ejemplo de formato, no una paleta para copiar.)

## 4. Tipografía

Es lo que más cambia una web por menos esfuerzo.

- Elige por carácter: ¿cómo hablaría este negocio? Evita las de siempre (Inter, Roboto, Poppins, Montserrat,
  Space Grotesk, Playfair Display) salvo que sean la marca del cliente.
- Una familia variable con buen rango de pesos y anchos suele bastar. Si usas dos, que se noten distintas.
- Contraste de tamaño real: un titular puede ser de 5 a 10 veces el texto.
- Texto: 16–19 px, interlineado 1,5–1,7, líneas de 45–75 caracteres.
- Titulares grandes: interlineado 0,9–1,1 y espaciado de letra ligeramente negativo.
- Comprueba que la fuente tiene tildes, `ñ`, `¿`, `¡` y `€`.
- Sírvela desde el proyecto (paquetes `@fontsource/...` o archivos `.woff2`) con `font-display: swap`.

```css
:root {
  --t-texto: clamp(1rem, 0.95rem + 0.25vw, 1.15rem);
  --t-h2: clamp(1.9rem, 1.3rem + 2.6vw, 3.6rem);
  --t-h1: clamp(2.7rem, 1.2rem + 7vw, 8rem);
}
h1, h2 { text-wrap: balance; }
p { text-wrap: pretty; max-width: 65ch; }
```

Las palabras largas en español («Rehabilitación») rompen los titulares en móvil: pruébalo a 360 px.

## 5. Composición

- Dibuja la portada en ASCII en dos o tres versiones antes de elegir.
- Alterna la densidad: una sección llena, una vacía. El mismo ritmo en todas aburre.
- Alinea a pocas líneas maestras. Romper la retícula solo luce si se nota que existe.
- El espacio entre grupos debe ser claramente mayor que dentro del grupo.
- No metas todo en tarjetas. Una lista, una tabla o una frase grande suelen contarlo mejor.
- En la primera pantalla debe entenderse qué es y qué hacer, también en móvil y sin esperar animaciones.

```
┌──────────────────────────────┐
│ logo                 reserva │
│                              │
│ TITULAR QUE                  │
│ OCUPA CASI TODO     ┌──────┐ │
│                     │ foto │ │
│ frase y botón       │      │ │
└─────────────────────┴──────┴─┘
```

## 6. Imágenes

- Mejor una imagen buena a gran tamaño que seis de archivo.
- Si no hay fotos, no las finjas: ilustración SVG propia, tipografía, 3D, patrón o textura generada.
- Mismo tratamiento para todas (recorte, luz, color), para que parezcan del mismo sitio.
- Formatos AVIF o WebP, con `width` y `height` puestos para que la página no salte. `loading="lazy"` en todas
  menos en la principal.

## 7. Detalles que suben el nivel

- Favicon, título de pestaña, descripción e imagen para compartir en redes.
- Color de selección, subrayados cuidados y foco visible diseñado a juego.
- Radios coherentes: el de dentro = el de fuera menos el relleno.
- Sombras teñidas con el color del fondo y en dos capas, o ninguna.
- Números alineados con `font-variant-numeric: tabular-nums`.
- Página 404 y pie de página con la misma personalidad que la portada.

## Antes de programar, comprueba

1. ¿La idea solo vale para este cliente?
2. ¿Hay un único momento estrella?
3. ¿He caído en algún tópico de la lista del SKILL.md sin que me lo pidieran?
4. ¿Se entiende en cinco segundos qué es y qué hacer?
5. ¿Funciona en móvil la misma idea, aunque sea con otra composición?
