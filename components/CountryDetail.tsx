"use client";

import { useEffect, useRef } from "react";
import type { Country } from "@/lib/countries";

export default function CountryDetail({ country, onClose }: { country: Country; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  // <dialog> nativo: ya trae foco y cierre con Escape.
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="detail-title">
      {country.flag && <img src={country.flag} alt={`Bandera de ${country.name}`} />}
      <h2 id="detail-title">{country.name}</h2>
      <dl>
        <dt>Población</dt>
        <dd>{country.population?.toLocaleString("es-PE") ?? "Sin datos"}</dd>
        <dt>Moneda(s)</dt>
        <dd>{country.currencies.join(", ") || "Sin datos"}</dd>
        <dt>Idioma(s)</dt>
        <dd>{country.languages.join(", ") || "Sin datos"}</dd>
      </dl>
      <button onClick={() => ref.current?.close()}>Cerrar</button>
    </dialog>
  );
}
