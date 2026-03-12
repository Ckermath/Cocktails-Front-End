import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { CocktailsComponent } from './cocktails.component';
import { CocktailComponent } from './cocktail.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'cocktails',
        component: CocktailsComponent
    },
    {
        path: 'cocktails/:id',
        component: CocktailComponent
    }
];
