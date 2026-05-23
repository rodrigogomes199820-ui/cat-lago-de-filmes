import { Component, HostListener } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent {

  isMobile = window.innerWidth <= 1024;

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth <= 1024;
  }

  closeSidebar(drawer: MatSidenav): void {
    if (this.isMobile) {
      drawer.close();
    }
  }

}
