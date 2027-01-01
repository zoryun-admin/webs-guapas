# Webs guapas

Un paquete de skills para que Claude haga webs con aspecto de estudio profesional: con una idea propia,
animaciones con sentido, 3D cuando toca, bien en el móvil y revisadas con capturas antes de entregarlas.

Una *skill* es una carpeta con instrucciones que Claude lee cuando le hacen falta. No tienes que saber
programar ni aprenderte comandos: la instalas una vez y luego pides la web con tus palabras.

## Instalarlo

### Lo más fácil: que lo haga Claude

Abre Claude Code y pega esto:

> Instala las skills de https://github.com/zoryun-admin/webs-guapas siguiendo el apartado «Instrucciones para Claude» de su README.

### A mano, en Claude Code

Escribe estos dos comandos en el chat, uno detrás de otro:

```
/plugin marketplace add zoryun-admin/webs-guapas
```

```
/plugin install webs-guapas@webs-guapas
```

Después abre una conversación nueva.

### En la web o la app de chat de Claude

Descarga el repositorio (**Code → Download ZIP**), descomprímelo, comprime la carpeta `skills/webs-guapas` en un
`.zip` y súbelo en el apartado de skills de los ajustes de Claude. Repite con las otras carpetas de `skills/`
que quieras, sobre todo `frontend-design`. En el chat hay cosas que no funcionan igual que en Claude Code, como
arrancar la web en tu ordenador o pasar el revisor.

## Usarlo

Pide la web con normalidad. Cuanto más concreto seas sobre el negocio, menos genérica sale:

> Hazme una web para el taller de motos de mi primo, en Cádiz. Arregla clásicas. Quiero que la gente le
> escriba por WhatsApp. Que quede guapa y que no parezca hecha con IA.

> Esta web se ve muy sosa. Rediséñala sin cambiar los textos.

> Quiero una portada en 3D con unas zapatillas que se puedan girar.

Si Claude no usa la skill por su cuenta, empieza el mensaje con `/webs-guapas:webs-guapas` (o `/webs-guapas` si
copiaste las carpetas a mano).

Ayuda mucho darle fotos reales, el logo, dos o tres webs que te gusten y qué te gusta de cada una.

## Qué incluye

| Skill | Para qué sirve |
|---|---|
| **webs-guapas** | La principal. Dirige el proceso y trae guías de dirección visual, animación, 3D, revisión y publicación, más un revisor automático |
| frontend-design | Criterio de diseño para no caer en plantillas |
| design-system | Colores, tipografías y componentes coherentes |
| design-critique | Crítica de un diseño: jerarquía, uso, consistencia |
| accessibility-review | Que la pueda usar todo el mundo (WCAG 2.1 AA) |
| ux-copy | Textos de botones, errores y avisos |
| design-handoff | Pasar el diseño a otro programador |
| threejs-scene-setup | Base de una escena 3D |
| threejs-gltf-loading | Cargar y animar modelos 3D |
| threejs-materials-lighting | Materiales, luces y sombras |

El revisor abre la web en cinco tamaños de pantalla, guarda capturas y avisa de fallos como scroll horizontal,
imágenes rotas o errores. Necesita [Node.js](https://nodejs.org) 20 o superior y Chrome o Edge.

---

## Instrucciones para Claude

Si una persona te ha dado este enlace para que lo instales, sigue estos pasos. Háblale en su idioma y sin
tecnicismos.

1. **Instala el plugin** desde la terminal:

   ```bash
   claude plugin marketplace add zoryun-admin/webs-guapas
   claude plugin install webs-guapas@webs-guapas
   ```

2. **Si el comando `claude` no existe o falla**, clona el repositorio en una carpeta temporal y copia cada
   carpeta de `skills/` dentro de `~/.claude/skills/` (en Windows, `%USERPROFILE%\.claude\skills\`). Si ya hay
   una con el mismo nombre, no la sobrescribas sin preguntar. Usa solo uno de los dos métodos, para no tener
   las skills duplicadas.

3. **Comprueba el resultado**: `claude plugin list` debe mostrar `webs-guapas`, o deben existir los archivos
   `~/.claude/skills/<nombre>/SKILL.md`. No digas que está instalado sin haberlo mirado.

4. **Explica a la persona** que abra una conversación nueva y pida una web con sus palabras. Ofrécele un ejemplo.

Instalarlo no requiere claves, cuentas ni cambiar permisos o ajustes.

Cuando te pidan una web, empieza por la skill `webs-guapas`: su tabla «Mapa» indica qué más abrir en cada fase.

## Actualizar o quitar

```bash
claude plugin marketplace update webs-guapas
claude plugin update webs-guapas@webs-guapas
```

```bash
claude plugin uninstall webs-guapas@webs-guapas
```

## Otras cosas que combinan bien

No van incluidas porque dependen de un servicio o ya las distribuye su autor:

- **Figma**: plugin oficial, para pasar diseños de Figma a código. Necesita cuenta de Figma.
- **Playwright**: el revisor lo usa y se instala dentro de cada proyecto.

## Créditos y licencia

La skill `webs-guapas` es propia. Las demás son de sus autores y se incluyen sin modificar, con su licencia
en cada carpeta. Los detalles están en [CREDITOS.md](CREDITOS.md). Todo el repositorio se distribuye con
licencia [Apache 2.0](LICENSE).

No es un producto oficial de Anthropic.
