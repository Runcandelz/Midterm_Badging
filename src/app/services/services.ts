import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { combineLatest } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { DataService } from '../data-service';
import { TitleCaseWordsPipe } from '../title-case-words-pipe';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TitleCaseWordsPipe],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class Services {
  search = new FormControl('');
  filteredPosts$;

  constructor(private dataService: DataService) {
    this.filteredPosts$ = combineLatest([
      this.dataService.posts$,
      this.search.valueChanges.pipe(startWith(''))
    ]).pipe(
      map(([posts, term]) => {
        const t = (term || '').toLowerCase();
        return posts.filter(post =>
          post.title.toLowerCase().includes(t) ||
          post.body.toLowerCase().includes(t)
        );
      })
    );
  }
}
