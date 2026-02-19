# Remesas tasas (PWA)

## Cómo editar las tasas
1) Abre `rates.json`
2) Cambia los valores:
- `usd_bcv`: USD → VES (BCV)
- `br_ve`: BRL → VES (Brasil → Venezuela)
- `ve_br`: VES → BRL (Venezuela → Brasil)

3) Actualiza `lastUpdated` (opcional). Si no lo cambias, puedes dejarlo igual, pero se verá la misma fecha.
   Formato recomendado: ISO, ejemplo: `2026-01-27T08:47:30`

4) Sube TODO a Netlify (drag & drop o redeploy).

## Instalar como app
- En Android/Chrome: menú ⋮ → **Instalar aplicación** (o "Agregar a pantalla de inicio").
- Debe estar servido por HTTPS y tener `manifest` + `service worker`.
