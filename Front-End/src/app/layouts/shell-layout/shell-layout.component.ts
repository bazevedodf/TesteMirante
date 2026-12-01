import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-shell-layout',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './shell-layout.component.html',
  styleUrl: './shell-layout.component.scss',
})
export class ShellLayoutComponent {
  readonly menuMobileAberto = signal(false);

  alternarMenuMobile(): void {
    this.menuMobileAberto.update((aberto) => !aberto);
  }

  fecharMenuMobile(): void {
    this.menuMobileAberto.set(false);
  }
}

