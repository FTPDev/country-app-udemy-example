import Country from "../interfaces/country";
import CountryResponse from "../interfaces/country-response";

export default class CountryMapper {
    static CountryResponseToCountryList(countries: any[]): Country[] {
        if (!countries) return [];

        const countryList: Country[] = countries.map(item => ({
            name: item.translations["spa"].common,
            capital: item.capital ? item.capital[0] : 'N/A',
            population: item.population,
            flag: item.flag,
            image: item.flags.svg,
            code: item.cca2
        }));

        return countryList;
    }

    static toCountryList(data: any[]): string[] {
        return data.map(item => item.name.common);
    }
}