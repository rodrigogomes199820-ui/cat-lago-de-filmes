import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  movies: any[] = [];

  currentIndex = 0;

  constructor(
    private movieService: MovieService
  ) {}

  ngOnInit(): void {

    this.getPopularMovies();

  }

  getPopularMovies() {

    this.movieService
      .getPopularMovies()
      .subscribe((response: any) => {

        this.movies = response.results;

        console.log(this.movies);

        this.startSlider();

      });

  }

  startSlider() {

    setInterval(() => {

      this.currentIndex++;

      if (this.currentIndex >= this.movies.length) {

        this.currentIndex = 0;

      }

    }, 5000);

  }

}
