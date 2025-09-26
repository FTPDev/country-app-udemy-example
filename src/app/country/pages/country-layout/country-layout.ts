import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-country-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './country-layout.html',
  styleUrls: ['./country-layout.css']
})
export default class CountryLayout {

}
