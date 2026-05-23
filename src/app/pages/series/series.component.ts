import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-series',
  templateUrl: './series.component.html',
  styleUrls: ['./series.component.scss']
})
export class SeriesComponent implements OnInit {

  popularSeries: any[] = [];

  topRatedSeries: any[] = [];

  comedySeries: any[] = [];

  dramaSeries: any[] = [];

  actionSeries: any[] = [];

  scienceSeries: any[] = [];

  animationSeries: any[] = [];

  constructor(
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    this.getPopularSeries();

    this.getTopRatedSeries();

    this.getComedySeries();

    this.getDramaSeries();

    this.getActionSeries();

    this.getScienceSeries();

    this.getAnimationSeries();
  }

  getPopularSeries(): void {
    this.movieService
      .getPopularSeries()
      .subscribe((response: any) => {
        this.popularSeries = response.results;
      });
  }

  getTopRatedSeries(): void {
    this.movieService
      .getTopRatedSeries()
      .subscribe((response: any) => {
        this.topRatedSeries = response.results;
      });
  }

  getComedySeries(): void {
    this.movieService
      .getComedySeries()
      .subscribe((response: any) => {
        this.comedySeries = response.results;
      });
  }

  getDramaSeries(): void {
    this.movieService
      .getDramaSeries()
      .subscribe((response: any) => {
        this.dramaSeries = response.results;
      });
  }

  getActionSeries(): void {
    this.movieService
      .getActionSeries()
      .subscribe((response: any) => {
        this.actionSeries = response.results;
      });
  }

  getScienceSeries(): void {
    this.movieService
      .getScienceSeries()
      .subscribe((response: any) => {
        this.scienceSeries = response.results;
      });
  }

  getAnimationSeries(): void {
    this.movieService
      .getAnimationSeries()
      .subscribe((response: any) => {
        this.animationSeries = response.results;
      });
  }

}
