import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Logo } from '../logo/logo';

@Component({
  selector: 'app-footer',
  imports: [RouterModule, Logo],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {}
