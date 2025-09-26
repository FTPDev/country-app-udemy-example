import { Component, inject, signal } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { CountryService } from '../../services/country.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { Table } from "../../components/table/table";

@Component({
  selector: 'app-capital',
  imports: [SearchInput, Table],
  templateUrl: './capital.html',
  styleUrl: './capital.css'
})
export default class Capital {
  countryService = inject(CountryService);
  query = signal('');

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) return of([]);
      return this.countryService.getCountryByCapital(params.query);
    },
  });
}
