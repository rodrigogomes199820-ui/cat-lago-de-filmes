import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private apiKey = '6721b45349407723296a91f140a21629';

  private apiUrl =
    'https://api.themoviedb.org/3';

  constructor(private http: HttpClient) {}

  getPopularMovies() {

    return this.http.get(
      `${this.apiUrl}/movie/popular?api_key=${this.apiKey}&language=pt-BR`
    );

  }

  searchMovies(movie: string) {

    return this.http.get(
      `${this.apiUrl}/search/movie?api_key=${this.apiKey}&query=${movie}&language=pt-BR`
    );

  }

}