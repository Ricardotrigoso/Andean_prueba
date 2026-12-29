import type { Country } from "./countries";

// Ignora mayúsculas y tildes.
const normalize = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

// Busca por nombre (español o inglés) y filtra por región.
export function filterCountries(countries: Country[], query: string, region: string): Country[] {
  const q = normalize(query);
  return countries.filter(
    (c) =>
      (!region || c.region === region) &&
      [c.name, c.englishName].some((name) => normalize(name).includes(q)),
  );
}
