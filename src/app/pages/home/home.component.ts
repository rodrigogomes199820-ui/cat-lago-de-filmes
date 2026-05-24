import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  movies: any[] = [];

  popularMovies: any[] = [];

  topRatedMovies: any[] = [];

  comedyMovies: any[] = [];

  dramaMovies: any[] = [];

  actionMovies: any[] = [];

  scienceMovies: any[] = [];

  animationMovies: any[] = [];

  currentIndex = 0;

  isSearching = false;

  constructor(
    private movieService: MovieService
  ) {}

  ngOnInit(): void {

    this.getPopularMovies();

    this.getTopRatedMovies();

    this.getComedyMovies();

    this.getDramaMovies();

    this.getActionMovies();

    this.getScienceMovies();

    this.getAnimationMovies();

    this.movieService.searchTerm$
      .subscribe(term => {

        this.isSearching = term.trim().length > 0;

        if (this.isSearching) {

          this.movieService
            .searchMovies(term)
            .subscribe((response: any) => {

              this.popularMovies = response.results;

            });

        } else {

          this.getPopularMovies();

        }

      });

  }

  getPopularMovies() {

    this.movieService
      .getPopularMovies()
      .subscribe((response: any) => {

        this.movies = response.results;

        this.popularMovies = response.results;

        this.startSlider();

      });

  }

  getTopRatedMovies() {

    this.movieService
      .getTopRatedMovies()
      .subscribe((response: any) => {

        this.topRatedMovies = response.results;

      });

  }

  getComedyMovies() {

    this.movieService
      .getComedyMovies()
      .subscribe((response: any) => {

        this.comedyMovies = response.results;

      });

  }

  getDramaMovies() {

    this.movieService
      .getDramaMovies()
      .subscribe((response: any) => {

        this.dramaMovies = response.results;

      });

  }

  getActionMovies() {

    this.movieService
      .getActionMovies()
      .subscribe((response: any) => {

        this.actionMovies = response.results;

      });

  }

  getScienceMovies() {

    this.movieService
      .getScienceMovies()
      .subscribe((response: any) => {

        this.scienceMovies = response.results;

      });

  }

  getAnimationMovies() {

    this.movieService
      .getAnimationMovies()
      .subscribe((response: any) => {

        this.animationMovies = response.results;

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