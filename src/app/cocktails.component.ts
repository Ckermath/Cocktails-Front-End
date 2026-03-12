import { Component, OnInit } from '@angular/core';
import { WebService } from './web.service';
import {FormBuilder} from '@angular/forms';
import {ActivatedRoute, RouterModule, RouterOutlet} from '@angular/router';

@Component({
selector: 'cocktails',
standalone: true,
imports: [RouterOutlet, RouterModule],
providers: [WebService],
templateUrl: './cocktails.component.html',
styleUrls: ['./cocktails.component.css']
})

export class CocktailsComponent implements OnInit{
    
    constructor(private webService: WebService,  private formBuilder: FormBuilder, private route: ActivatedRoute) {
    }
    cocktails_list: any = {};
    page = 1;
    pageSize: number = 3;
    currentpage = this.page;

    ngOnInit() {
        if (sessionStorage['page']) {
            this.page = Number(sessionStorage['page']);
            }

        this.webService.getCocktails(this.page);
        this.webService.cocktails.subscribe((response) => {
            this.cocktails_list = response;
        })
    }

    previousPage() {
        if (this.page > 1) {
          this.page = this.page - 1;
          sessionStorage['page'] = this.page;
          this.webService.getCocktails(this.page).subscribe((response: any) => {
            this.cocktails_list = response;
          });
        }
      }
      nextPage() {
        if (this.page < this.dataService.getLastPageNumber())
            {
                this.page = this.page + 1;
                sessionStorage['page'] = this.page;
                this.webService.getCocktails(this.page).subscribe((response: any) => {
                    this.cocktails_list = response;
          });
        }
    }  
}

    