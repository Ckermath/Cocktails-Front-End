import { Component } from '@angular/core';
import { WebService } from './web.service';
import { DataService } from './data.service';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cocktail',
  standalone: true,
  imports: [RouterOutlet, CommonModule, ReactiveFormsModule],
  providers: [DataService, WebService],
  templateUrl: './cocktail.component.html',
  styleUrl: './cocktail.component.css'
})
export class CocktailComponent {
    cocktail_list: any;
    review_list: any;
    reviewForm: any;
  constructor(
    public dataService: DataService,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private webService: WebService
  ) { }

  ngOnInit(){
    this.cocktail_list =
        this.dataService.getCocktail(
            this.route.snapshot.paramMap.get('id'));
            console.log(this.cocktail_list[0]['reviews'])
    this.reviewForm = this.formBuilder.group( {
        name: '',
        review: '',
        rating: 5
    })
  }

  getCocktail(){
    this.webService.getCocktail(
        this.route.snapshot.paramMap.get('id')
      ).subscribe((response: any) => {
        this.cocktail_list = [response];
        // Additional code here
      });
      
      this.webService.getReviews(
        this.route.snapshot.paramMap.get('id')
      ).subscribe((response) => {
        this.review_list = response;
      });
      
  }

  onSubmit() {
    this.webService.postReview(
      this.route.snapshot.paramMap.get('id'),
      this.reviewForm.value
    ).subscribe((response) => {
      this.reviewForm.reset();
      this.webService.getReviews(
        this.route.snapshot.paramMap.get('id'))
        .subscribe( (response) => {
        this.review_list = response;
        });
    });
  }
}
