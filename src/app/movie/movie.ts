import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-movie',
  standalone: false,
  templateUrl: './movie.html',
  styleUrl: './movie.css'
})
export class Movie {
@Input() name='';
@Input() imgUrl='';
}
