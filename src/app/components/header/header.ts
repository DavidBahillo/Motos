import { Component } from '@angular/core';
import { RouterLinkActive, RouterModule } from '@angular/router';
import { Logo } from '../logo/logo';

@Component({
  selector: 'app-header',
  imports: [RouterModule, RouterLinkActive, Logo],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  // Propiedad para controlar si el menú móvil está abierto o cerrado
  isMenuOpen = false;

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }
}
