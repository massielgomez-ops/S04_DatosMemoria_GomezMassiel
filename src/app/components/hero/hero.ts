import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: false,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  verCursos() {
    const seccion = document.getElementById('series-crud');
    seccion?.scrollIntoView({ behavior: 'smooth' });
  }
}
