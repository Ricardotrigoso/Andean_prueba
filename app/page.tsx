import CountryExplorer from "@/components/CountryExplorer";
import { getCountries } from "@/lib/countries";

// Se renderiza en cada visita; la respuesta de la API sí queda en caché.
export const dynamic = "force-dynamic";

export default async function Page() {
  const countries = await getCountries();
  return <CountryExplorer countries={countries} />;
}
