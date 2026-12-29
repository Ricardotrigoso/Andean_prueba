"use client";

import { useState } from "react";
import type { Country } from "@/lib/countries";
import { filterCountries } from "@/lib/filter";
import CountryDetail from "./CountryDetail";

export default function CountryExplorer({ countries }: { countries: Country[] }) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [selected, setSelected] = useState<Country | null>(null);

  const regions = [...new Set(countries.map((c) => c.region))].sort();

  // Valor derivado: no hace falta guardarlo en otro estado.
  const visible = filterCountries(countries, query, region);

  return (
    <>
      <div className="controls">
        <input
          type="search"
          aria-label="Buscar país por nombre"
          placeholder="Buscar por nombre (español o inglés)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select aria-label="Filtrar por región" value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="">Todas las regiones</option>
          {regions.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>

      <p aria-live="polite">{visible.length ? `${visible.length} ${visible.length === 1 ? "país" : "países"}` : "Ningún país coincide con tu búsqueda."}</p>

      <ul>
        {visible.map((c) => (
          <li key={c.id}>
            <button className="card" onClick={() => setSelected(c)}>
              {c.flag && <img src={c.flag} alt="" loading="lazy" />}
              <strong>{c.name}</strong>
              <span>Capital: {c.capital}</span>
              <span>Región: {c.region}</span>
            </button>
          </li>
        ))}
      </ul>

      {selected && <CountryDetail country={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
