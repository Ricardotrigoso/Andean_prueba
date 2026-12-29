# Países del mundo (prueba técnica Andean)

Next.js (App Router) + TypeScript.

## Ejecutar
1. Crea una API key gratuita en https://restcountries.com/sign-up
2. Copia `.env.example` a `.env.local` y pega la clave
3. `npm install && npm run dev` y abre http://localhost:3000

## Decisiones técnicas
- Se usa la API v5: las versiones anteriores están retiradas.
- La clave se usa solo en el servidor, así no se expone en el navegador.
- La API pagina los resultados; se piden todas las páginas y se cachean un día.
- Búsqueda y filtro se hacen en el cliente (son pocos cientos de registros).
- Nombres en español con `Intl.DisplayNames`; se puede buscar en español o inglés.
- La lógica de filtrado está aislada en `lib/filter.ts` y tiene pruebas (`npm test`).
- `loading.tsx` y `error.tsx` cubren la carga y los fallos de la API.
