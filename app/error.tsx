"use client";

export default function ErrorPage() {
  return (
    <div role="alert">
      <p>No se pudieron cargar los países. Revisa tu conexión y vuelve a intentarlo.</p>
      <button onClick={() => window.location.reload()}>Reintentar</button>
    </div>
  );
}
