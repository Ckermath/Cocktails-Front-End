import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {BehaviorSubject, Subject} from 'rxjs';

@Injectable()
export class WebService {
  pageSize: number = 3;

  constructor(private http: HttpClient) {}

  private pCocktails = new Subject();
  public cocktails = this.pCocktails.asObservable();

  getCocktails(page: number) {
    return this.http.get<any>(
      'http://localhost:5000/cocktails?pn='+ page + '&ps='+ this.pageSize);
  }

  getCocktail(id: any) {
    return this.http.get<any>(
    'http://localhost:5000/cocktails/' + id);
  }
  
  getReviews(id: any) {
    return this.http.get<any>('http://localhost:5000/cocktails/' + id + '/reviews');   
    }

    postReview(id: any, review: any) {
        // Create a new FormData object to send the data
        let postData = new FormData();
      
        // Append review data to FormData
        postData.append("name", review.username);
        postData.append("review", review.review);
        postData.append("rating", review.rating);
      
        // Make the HTTP POST request and return the observable
        return this.http.post<any>(
          'http://localhost:5000/cocktails/'+ id + '/reviews', 
          postData
        );
      }
      
}
