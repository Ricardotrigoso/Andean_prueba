// Este módulo solo se importa desde el servidor: la API key nunca llega al navegador.
const API_URL = "https://api.restcountries.com/countries/v5";
const FIELDS = "names.common,codes.alpha_2,codes.alpha_3,capitals,region,population,currencies,languages,flag.url_svg";
const PAGE_SIZE = 100;

// Forma de la respuesta de la API (solo lo que usamos).
type ApiCountry = {
  names: { common: string };
  codes?: { alpha_2?: string; alpha_3?: string };
  capitals?: { name: string }[];
  region?: string;
  population?: number;
  currencies?: { code: string; name: string; symbol?: string }[];
  languages?: { name: string }[];
  flag?: { url_svg?: string };
};

type ApiResponse = { data: { objects: ApiCountry[]; meta: { more: boolean } } };

// Modelo propio: si la API cambia, solo se toca este archivo.
export type Country = {
  id: string;
  name: string;
  englishName: string;
  capital: string;
  region: string;
  population: number | null;
  currencies: string[];
  languages: string[];
  flag: string | null;
};

const regionNames = new Intl.DisplayNames(["es"], { type: "region" });

// Nombre en español según el código ISO; si no hay código válido, queda el de la API.
function spanishName(c: ApiCountry): string {
  const code = c.codes?.alpha_2;
  return (code && /^[A-Z]{2}$/.test(code) && regionNames.of(code) !== code && regionNames.of(code)) || c.names.common;
}

function toCountry(c: ApiCountry): Country {
  return {
    id: c.codes?.alpha_3 || c.names.common,
    name: spanishName(c),
    englishName: c.names.common,
    capital: c.capitals?.map((x) => x.name).join(", ") || "Sin capital",
    region: c.region || "Sin región",
    population: c.population ?? null,
    currencies: c.currencies?.map((x) => `${x.name} (${x.code})`) ?? [],
    languages: c.languages?.map((x) => x.name) ?? [],
    flag: c.flag?.url_svg ?? null,
  };
}

export async function getCountries(): Promise<Country[]> {
  const key = process.env.RESTCOUNTRIES_API_KEY;
  if (!key) throw new Error("Falta RESTCOUNTRIES_API_KEY en .env.local");

  const all: ApiCountry[] = [];
  let more = true;

  // La API entrega los resultados por páginas.
  for (let offset = 0; more; offset += PAGE_SIZE) {
    const url = `${API_URL}?response_fields=${FIELDS}&limit=${PAGE_SIZE}&offset=${offset}`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${key}` },
      next: { revalidate: 86400 }, // caché de un día
    });
    if (!res.ok) throw new Error(`La API respondió ${res.status}`);

    const { data }: ApiResponse = await res.json();
    all.push(...data.objects);
    more = data.meta.more;
  }

  return all.map(toCountry).sort((a, b) => a.name.localeCompare(b.name, "es"));
}
