import { Component, inject, signal } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { CountryService } from '../../services/country.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { Table } from '../../components/table/table';

@Component({
  selector: 'app-region',
  imports: [SearchInput,Table],
  templateUrl: './region.html',
  styleUrl: './region.css'
})
export default class Region {
  countryService = inject(CountryService);
  query = signal('');

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) return of([]);
      return this.countryService.getCountryByRegion(params.query);
    },
  });
}

