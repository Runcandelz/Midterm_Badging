import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, shareReplay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  posts$: Observable<any[]>;

  constructor(private http: HttpClient) {
    this.posts$ = this.http
      .get<any[]>('https://jsonplaceholder.typicode.com/posts')
      .pipe(
        catchError(error => {
          console.error('Failed to fetch posts', error);
          return of([]);
        }),
        shareReplay(1)
      );
  }
}
