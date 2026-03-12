import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CocktailsComponent } from './cocktails.component'
import { NavComponent } from './nav.component'
import { DataService } from './data.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CocktailsComponent, NavComponent],
  providers: [DataService],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'My Cocktails FE'

  constructor(private dataService: DataService) { }
  ngOnInit() {
  //this.dataService.populateReviews();
  }
}
