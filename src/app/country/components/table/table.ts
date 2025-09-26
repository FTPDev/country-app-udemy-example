import { Component, input } from '@angular/core';
import Country from '../../interfaces/country';
import { DecimalPipe, LowerCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-table',
  imports: [DecimalPipe, RouterLink, LowerCasePipe],
  templateUrl: './table.html',
  styleUrl: './table.css'
})
export class Table {
  countries = input.required<Country[]>();
  isLoading = input<boolean>(false);
  error = input<string | unknown | null>('');
}
