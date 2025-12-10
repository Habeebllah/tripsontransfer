import { Country, State } from "country-state-city";

export function getCountryName(countryCode: string): string {
  return Country.getCountryByCode(countryCode)?.name || countryCode;
}

export function getStateName(countryCode: string, stateCode: string): string {
  return (
    State.getStateByCodeAndCountry(stateCode, countryCode)?.name || stateCode
  );
}

export function mapCities(citiesObj: Record<string, string>): string[] {
  return Object.values(citiesObj);
}
