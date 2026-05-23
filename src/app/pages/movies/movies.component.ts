import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.scss']
})
export class MoviesComponent implements OnInit {

  popularMovies: any[] = [];

  topRatedMovies: any[] = [];

  comedyMovies: any[] = [];

  dramaMovies: any[] = [];

  actionMovies: any[] = [];

  scienceMovies: any[] = [];

  animationMovies: any[] = [];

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
  }

  getPopularMovies(): void {
    this.movieService
      .getPopularMovies()
      .subscribe((response: any) => {
        this.popularMovies = response.results;
      });
  }

  getTopRatedMovies(): void {
    this.movieService
      .getTopRatedMovies()
      .subscribe((response: any) => {
        this.topRatedMovies = response.results;
      });
  }

  getComedyMovies(): void {
    this.movieService
      .getComedyMovies()
      .subscribe((response: any) => {
        this.comedyMovies = response.results;
      });
  }

  getDramaMovies(): void {
    this.movieService
      .getDramaMovies()
      .subscribe((response: any) => {
        this.dramaMovies = response.results;
      });
  }

  getActionMovies(): void {
    this.movieService
      .getActionMovies()
      .subscribe((response: any) => {
        this.actionMovies = response.results;
      });
  }

  getScienceMovies(): void {
    this.movieService
      .getScienceMovies()
      .subscribe((response: any) => {
        this.scienceMovies = response.results;
      });
  }

  getAnimationMovies(): void {
    this.movieService
      .getAnimationMovies()
      .subscribe((response: any) => {
        this.animationMovies = response.results;
      });
  }

}
