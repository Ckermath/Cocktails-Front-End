import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CocktailsComponent } from './cocktails.component';

@Component({
  selector: 'home',
  imports: [RouterOutlet, CocktailsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
}