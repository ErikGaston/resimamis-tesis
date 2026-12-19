---
name: ux-pantallas
description: Revisar y mejorar una PANTALLA de Resimamis (UX + UI) con una rúbrica y un benchmark de patrones propios del stack. Usar cuando se pida mejorar, rediseñar, auditar o "hacer más usable" una página o componente del front, comparar contra buenas prácticas, resolver flujos incómodos (drag & drop, listas largas, formularios), o decidir un patrón de interacción en mobile. NO es para diseño visual genérico de terceros (Tailwind/shadcn/Next) ni para el sistema de diseño base, que vive en .claude/rules/10-frontend.md.
argument-hint: "[pantalla o ruta, ej: /salas]"
---

# Mejorar una pantalla de Resimamis

Esta skill es la **capa de criterio**: cómo revisar una pantalla, con qué rúbrica puntuarla y
qué patrón elegir. **No** repite el sistema de diseño —tokens, layout, dialogs, safe areas,
targets táctiles, regla de errores— que es fuente de verdad en
[`.claude/rules/10-frontend.md`](../../rules/10-frontend.md). Leé esa rule primero; esta skill
asume que la conocés.

## Contexto de uso (de acá salen casi todas las decisiones)

Resimamis es una **app de campo dentro de una Unidad de Neonatología**, no un dashboard de
escritorio. Quien la usa:

- Está **de pie**, con **una sola mano**, muchas veces con **guantes** y a veces apurada.
- Usa un **celular o tablet** en vertical. El ancho real de diseño es **390 px** (iPhone 14),
  la columna mide 444 px.
- Entra, hace **una** cosa (fichar, asignar, registrar, consultar) y sale.
- No va a "explorar la interfaz": necesita que la acción correcta esté a la vista y a un toque.

> Regla madre: **cada interacción tiene que poder hacerse con el pulgar, con guante, en un
> toque, sin precisión fina.** Si un patrón exige arrastrar, apuntar a un blanco chico o usar
> dos manos, está mal para este contexto aunque se vea lindo en desktop.

## Guardarraíles de stack (no negociables)

- **MUI v5 + Emotion.** No introducir Tailwind, shadcn/ui, styled-components ni Next.js.
- Las skills de terceros (`ui-ux-pro-max`, `premium-ui-design`) sirven **solo como material de
  criterio** (color, jerarquía, espaciado, tipografía). **Nunca** copiar su implementación:
  asumen otro stack y lo empujan. Esta skill existe para no depender de ellas al implementar.
- Reusar lo que ya hay: `common/PageHeader`, `common/PageScrollMain`, `common/ConfirmDialog`,
  `molecules/Footer`, los `atoms`. Antes de crear un componente, buscar si existe.
- Respetar las capas: `page` (Redux) → `template` (props) → `organism` → `molecule` → `atom`.

## Rúbrica de review (puntuá 0–3 por dimensión)

Para cada pantalla, 0 = ausente/roto, 1 = pobre, 2 = aceptable, 3 = ejemplar.

| # | Dimensión | Qué mirar |
|---|-----------|-----------|
| 1 | **Acción principal evidente** | ¿La tarea #1 de la pantalla está a la vista y a un toque? ¿Compite con ruido? |
| 2 | **Targets táctiles** | ≥ 44×44 (48 con guantes). `IconButton size="small"` = 30×30: hay que agrandarlo. |
| 3 | **Una mano / un toque** | ¿Se hace con el pulgar? ¿Requiere arrastre, long-press o precisión? → penalizar. |
| 4 | **Feedback inmediato** | Loading, estado ocupado, confirmación de éxito (toast), optimismo controlado. |
| 5 | **Errores (regla del repo)** | Login = inline; todo lo demás = **toast** vía saga. No duplicar en `Alert`. |
| 6 | **Estados vacío/carga/error** | ¿Los tres existen y dicen qué hacer? Nada de spinner infinito sin salida. |
| 7 | **Jerarquía y lectura** | Tipografía ≥ 14 px en cuerpo, contraste ≥ 4.5:1, un solo foco por sección. |
| 8 | **Consistencia** | Colores del tema (violeta `#8F00FF`, navy `#152C70`), botones sentence-case, copy de bajas no "irreversible". |
| 9 | **Costo de error** | ¿Una acción destructiva o costosa pide confirmación? ¿Se puede deshacer o es baja lógica? |
| 10 | **Velocidad percibida** | Skeletons sobre spinners, refresco sin bloquear, no recargar toda la vista por un cambio. |

Una pantalla "lista para defender" suma **≥ 24/30** y no tiene ningún 0.

## Benchmark de patrones (problema → patrón → anti-patrón)

Referencias: Material Design 3, Apple HIG (touch), heurísticas de Nielsen. Elegí el patrón de la
izquierda salvo que haya una razón explícita.

| Problema | Patrón recomendado (mobile de campo) | Anti-patrón |
|----------|--------------------------------------|-------------|
| **Mover un ítem entre grupos** (bebé→sala, voluntaria→bebé) | **Tap-first**: tocar el ítem → hoja/menú "Mover a…" con la lista de destinos (botones de 48px). Drag & drop **opcional** y secundario. | Drag & drop como **única** vía. En 390px con guantes es impreciso, se pelea con el scroll y excluye a quien no puede arrastrar. |
| **Contador por grupo** (bebés por sala) | **Badge/encabezado** siempre visible: "Sala A · 4 bebés". El dato ya existe en el back (`ObtenerBebesPorSala`). | Obligar a contar a ojo o abrir la sala para saber cuántos hay. |
| **Lista larga de personas** | Tarjeta con nombre + 1 dato clave + estado (chip de color) + **toda la fila es tappable** hacia el detalle. Buscador arriba. | Fila con muchos datos y varios botones chicos compitiendo por el toque. |
| **Elegir de un catálogo** (sala, estado) | `Select`/hoja inferior con opciones grandes. En listas cortas (≤6), chips o botones. | Teclado libre para algo que es un catálogo cerrado. |
| **Acción destructiva** | `common/ConfirmDialog`, describiendo el **efecto real** ("Dejará de aparecer en los listados"), nunca "irreversible" (son bajas lógicas). | `window.confirm`, o borrar sin confirmar, o decir "no se puede deshacer". |
| **Formulario** | Labels estáticas arriba del campo, `*` por `required`, footer de acciones anclado respetando `--app-vh` (que no lo tape el teclado iOS). | Floating labels sobre el borde del combo; footer con `dvh` pelado que el teclado tapa. |
| **Estado del ítem** | **Chip de color** con texto (Sin abrazar / Asignado / Abrazando). Color + texto, no solo color. | Codificar el estado solo por color (falla accesibilidad y con poca luz). |
| **Confirmar que algo pasó** | Toast de éxito con el resultado concreto ("Mia pasó a Sala B"). | Silencio tras la acción, o recargar toda la pantalla sin avisar. |
| **Refresco de datos en vivo** | Polling con `setInterval` pausado si `document.hidden`, botón de refresco manual, sin bloquear la vista. | Recargar y mostrar spinner a pantalla completa cada N segundos. |
| **Carga** | **Skeletons** con la forma del contenido. | Spinner centrado solo, que hace sentir la app más lenta. |

### Caso de referencia vivo: `/salas` (SalasEnVivoPage)

Es el ejemplo canónico de la tensión. Hoy **ya muestra el contador por sala** (bien) pero su
**única** forma de asignar y mover es **drag & drop con @dnd-kit** (manija + arrastre, touch
sensor con delay). En 390px con guante es justo lo que el benchmark desaconseja. La mejora tipo
es **agregar la vía tap-first** (tocar bebé → "Mover a sala…"; tocar voluntaria → "Asignar a
bebé…") **manteniendo** el drag como atajo para quien lo prefiera. No se borra el drag: se deja
de depender de él.

## Workflow para mejorar una pantalla

1. **Abrir la pantalla real.** Está levantada en `http://localhost:5173`. Navegá a la ruta y
   sacá screenshot (Claude in Chrome). Si toca coordinadora, la sesión de prueba ya la tiene.
2. **Leer el código**: la `page` (Redux), su `template` y los componentes que arma. Entender qué
   datos entran y qué handlers hay.
3. **Puntuar con la rúbrica** (0–3 × 10). Anotar los 0 y 1 con evidencia del screenshot/código.
4. **Proponer** 2–4 mejoras concretas ordenadas por impacto, cada una atada a una dimensión y a
   un patrón del benchmark. Decir qué se reusa y qué se crea.
5. **Implementar** respetando capas y stack. Cambios chicos y testeables. No romper la regla de
   errores ni los contratos de API (ver `sync-api-contract` si tocás llamadas).
6. **Verificar**: `npm run lint:errors`, correr/añadir el test (`*.test.jsx` al lado), y volver a
   sacar screenshot para comparar antes/después.
7. Si el cambio invalida una rule o agrega un patrón nuevo, actualizar `10-frontend.md` en la
   misma sesión (gobernanza).

## Checklist de salida

- [ ] La acción #1 se hace con el pulgar, con guante, en un toque.
- [ ] Ningún target < 44px; ningún estado (vacío/carga/error) sin resolver.
- [ ] Errores por toast (salvo login); nada duplicado en `Alert`.
- [ ] Color + texto para estados; contraste ≥ 4.5:1; cuerpo ≥ 14px.
- [ ] Acciones costosas con `ConfirmDialog` y copy de efecto real.
- [ ] `npm run lint:errors` en verde y test al lado del componente.
- [ ] Screenshot antes/después y puntaje de rúbrica ≥ 24/30.
