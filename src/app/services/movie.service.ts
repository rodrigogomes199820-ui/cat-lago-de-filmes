import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private apiKey = '6721b45349407723296a91f140a21629';

  private apiUrl = 'https://api.themoviedb.org/3';

  private searchTerm = new BehaviorSubject<string>('');

  searchTerm$ = this.searchTerm.asObservable();

  constructor(
    private http: HttpClient
  ) {}

  updateSearch(term: string) {

    this.searchTerm.next(term);

  }

  getMovies() {

    return this.http.get(
      `${this.apiUrl}/movie/popular?api_key=${this.apiKey}&language=pt-BR`
    );

  }

  getPopularMovies() {

    return this.http.get(
      `${this.apiUrl}/movie/popular?api_key=${this.apiKey}&language=pt-BR`
    );

  }

  getTopRatedMovies() {

    return this.http.get(
      `${this.apiUrl}/movie/top_rated?api_key=${this.apiKey}&language=pt-BR`
    );

  }

  getComedyMovies() {

    return this.http.get(
      `${this.apiUrl}/discover/movie?api_key=${this.apiKey}&with_genres=35&language=pt-BR`
    );

  }

  getDramaMovies() {

    return this.http.get(
      `${this.apiUrl}/discover/movie?api_key=${this.apiKey}&with_genres=18&language=pt-BR`
    );

  }

  getActionMovies() {

    return this.http.get(
      `${this.apiUrl}/discover/movie?api_key=${this.apiKey}&with_genres=28&language=pt-BR`
    );

  }

  getScienceMovies() {

    return this.http.get(
      `${this.apiUrl}/discover/movie?api_key=${this.apiKey}&with_genres=878&language=pt-BR`
    );

  }

  getAnimationMovies() {

    return this.http.get(
      `${this.apiUrl}/discover/movie?api_key=${this.apiKey}&with_genres=16&language=pt-BR`
    );

  }

  getPopularSeries() {

    return this.http.get(
      `${this.apiUrl}/tv/popular?api_key=${this.apiKey}&language=pt-BR`
    );

  }

  getTopRatedSeries() {

    return this.http.get(
      `${this.apiUrl}/tv/top_rated?api_key=${this.apiKey}&language=pt-BR`
    );

  }

  getComedySeries() {

    return this.http.get(
      `${this.apiUrl}/discover/tv?api_key=${this.apiKey}&with_genres=35&language=pt-BR`
    );

  }

  getDramaSeries() {

    return this.http.get(
      `${this.apiUrl}/discover/tv?api_key=${this.apiKey}&with_genres=18&language=pt-BR`
    );

  }

  getActionSeries() {

    return this.http.get(
      `${this.apiUrl}/discover/tv?api_key=${this.apiKey}&with_genres=10759&language=pt-BR`
    );

  }

  getScienceSeries() {

    return this.http.get(
      `${this.apiUrl}/discover/tv?api_key=${this.apiKey}&with_genres=10765&language=pt-BR`
    );

  }

  getAnimationSeries() {

    return this.http.get(
      `${this.apiUrl}/discover/tv?api_key=${this.apiKey}&with_genres=16&language=pt-BR`
    );

  }

  searchMovies(movie: string) {

    return this.http.get(
      `${this.apiUrl}/search/movie?api_key=${this.apiKey}&query=${movie}&language=pt-BR`
    );

  }

}