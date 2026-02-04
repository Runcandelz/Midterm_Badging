import { TitleCaseWordsPipe } from './../title-case-words-pipe';
import { Component } from '@angular/core';
import { CommonModule, NgFor, UpperCasePipe, SlicePipe } from '@angular/common';
import { DataService } from '../data-service';
import { map } from 'rxjs/operators';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NgFor, AsyncPipe, UpperCasePipe, SlicePipe,TitleCaseWordsPipe],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  latestPosts$;

  constructor(private dataService: DataService) {
    this.latestPosts$ = this.dataService.posts$.pipe(
      map(posts => posts.slice(0, 5))
    );
  }
}
