import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { CountryService } from '../../services/country.service';
import { Table } from '../../components/table/table';
import { SearchInput } from '../../components/search-input/search-input';

@Component({
  selector: 'app-name',
  imports: [SearchInput, Table],
  templateUrl: './name.html',
  styleUrl: './name.css'
})
export default class Name {
  countryService = inject(CountryService);
  query = signal('');

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) return of([]);
      return this.countryService.getCountryByName(params.query);
    },
  });
}
