import { describe, expect, it } from "vitest";
import type { Country } from "./countries";
import { filterCountries } from "./filter";

const country = (name: string, englishName: string, region: string): Country => ({
  id: englishName, name, englishName, region,
  capital: "", population: null, currencies: [], languages: [], flag: null,
});

const list = [country("Perú", "Peru", "Americas"), country("Japón", "Japan", "Asia")];
const names = (query: string, region = "") => filterCountries(list, query, region).map((c) => c.name);

describe("filterCountries", () => {
  it("ignora tildes y mayúsculas", () => expect(names("PERU")).toEqual(["Perú"]));
  it("busca también en inglés", () => expect(names("japan")).toEqual(["Japón"]));
  it("combina búsqueda y región", () => expect(names("peru", "Asia")).toEqual([]));
  it("sin filtros devuelve todo", () => expect(names("")).toHaveLength(2));
});
