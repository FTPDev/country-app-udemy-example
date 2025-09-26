import { Component, inject, resource, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { CountryService } from '../../services/country.service';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';


@Component({
  selector: 'app-country',
  imports: [],
  templateUrl: './country.html',
  styleUrl: './country.css'
})
export default class Country {
  countryService = inject(CountryService);
  query = signal(inject(ActivatedRoute).snapshot.params['code'] || '');

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) return of(null);
      return this.countryService.getCountryByCode(params.query);
    },
  });

}
