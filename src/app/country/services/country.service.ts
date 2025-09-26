import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import CountryMapper from '../mappers/country-mapper';
import { catchError, finalize, firstValueFrom, map, Observable, of } from 'rxjs';
import Country from '../interfaces/country';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  endpoint = 'https://restcountries.com/v3.1'
  http = inject(HttpClient)
  fromRegionList = signal({})
  fromCapitalList = signal({})
  fromCountryList = signal({})
  getCountryByCode = (codes: string): Observable<Country | null> => {
    if (!codes) return of(null);
    return this.http.get<Country[]>(`${this.endpoint}/alpha/${codes}`).pipe(
      map(CountryMapper.CountryResponseToCountryList), 
      map((list) => list.length > 0 ? list[0] : null), 
      catchError(() => of(null)));
  }

  getCountryByRegion(region: string) {
    return this.http.get<Country[]>(`${this.endpoint}/region/${region}`).pipe(map(CountryMapper.CountryResponseToCountryList), catchError(() => of([])));
  }

  getCountryByCapital(capital: string) {
    return this.http.get<Country[]>(`${this.endpoint}/capital/${capital}`).pipe(map(CountryMapper.CountryResponseToCountryList), catchError(() => of([])));
  }

  getCountryByName(country: string) {
    return this.http.get<Country[]>(`${this.endpoint}/name/${country}`).pipe(map(CountryMapper.CountryResponseToCountryList), catchError(() => of([])));
  }
}
