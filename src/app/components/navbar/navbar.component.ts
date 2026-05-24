import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { MovieService } from '../../services/movie.service';

interface NotificationItem {
  title: string;
  message: string;
  time: string;
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  constructor(private router: Router, private movieService: MovieService) {}

  searchTerm: string = '';
  showNotifications = false;
  notifications: NotificationItem[] = [
    {
      title: 'Novo lançamento',
      message: 'Filme “Aventura sem fim” adicionado ao catálogo.',
      time: 'Há 5 min'
    },
    {
      title: 'Série em destaque',
      message: '“Mistério 24h” agora está disponível na seção de séries.',
      time: 'Há 20 min'
    }
  ];

  get unreadCount(): number {
    return this.notifications.length;
  }

  logout(): void {
    this.router.navigateByUrl('/login');
  }

  onSearch(): void {
    this.movieService.updateSearch(this.searchTerm);
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
  }

  clearNotifications(): void {
    this.notifications = [];
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.showNotifications = false;
  }

}