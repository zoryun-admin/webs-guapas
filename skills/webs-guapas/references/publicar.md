# Publicar la web

Publicar hace que cualquiera pueda verla. Hazlo solo cuando el usuario lo pida, en la cuenta que él diga, y
avisa antes si algún servicio cuesta dinero. Los límites de los planes gratuitos cambian: compruébalos en la
web oficial, no de memoria.

## Dónde

| Web | Opción sencilla |
|---|---|
| Solo HTML/CSS/JS | Cloudflare Pages, Netlify, Vercel o GitHub Pages |
| Vite, Astro, Next.js | Vercel, Netlify o Cloudflare Pages |
| Servidor siempre encendido | Render, Railway o Fly.io |
| Base de datos y cuentas de usuario | Supabase, Neon… junto a cualquiera de las anteriores |

El plan gratuito de Vercel (Hobby) es para uso personal, no comercial. Dilo si la web es de un negocio.

## Antes

1. `npm run build` sin errores y revisado con `npm run preview`.
2. `.gitignore` con `node_modules`, `dist` y `.env`.
3. Busca claves en el código **y en el historial de git**. Si una se subió, hay que cambiarla: borrarla del
   archivo no basta.
4. Sin rutas de tu ordenador (`C:\Users\...`) ni `localhost` en el código.

Toda variable que empiece por `VITE_`, `NEXT_PUBLIC_` o `PUBLIC_` acaba visible en el navegador. Las claves
secretas se usan solo en el servidor.

## Ajustes habituales para Vite

- Comando de compilación: `npm run build`. Carpeta de salida: `dist`.
- Con rutas de React Router, las páginas interiores dan 404 al recargar si no rediriges. En Vercel,
  `vercel.json`:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

- En Netlify, un archivo `public/_redirects` con `/* /index.html 200`.
- En GitHub Pages, pon `base: '/nombre-del-repo/'` en `vite.config`.
- En Render, el servidor debe escuchar en `process.env.PORT`.

## Después

Abre la dirección pública en móvil y escritorio, recarga una página interior, envía el formulario de verdad y
mira la consola. Pasa también el revisor contra la dirección pública.

Para un dominio propio, el usuario lo compra y cambia los DNS; dale los registros exactos que indique el
servicio.
