import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../components/hero/hero.component';
import { AboutLayoutComponent } from '../../components/about-section/about-layout.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeroComponent, AboutLayoutComponent],
  template: `
    <main class="home-pure-scene-main">
      <app-hero id="home-hero-root"></app-hero>
      <app-about-layout [embeddedMode]="true"></app-about-layout>
    </main>
  `,
  styles: [`
    .home-pure-scene-main {
      width: 100%;
      min-height: 100vh;
      overflow-x: clip;
      margin: 0;
      padding: 0;
      background: #eaeaea;
    }
  `]
})
export class HomeComponent {}
