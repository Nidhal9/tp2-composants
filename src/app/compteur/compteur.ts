import { Component } from '@angular/core';

@Component({
  selector: 'app-compteur',
  templateUrl: './compteur.html',
  styleUrls: ['./compteur.css'],
  standalone: true,
  imports: []
})
export class CompteurComponent {
  valeur = 0;
  minimum = -10;
  maximum = 10;

  incrementer(): void {
    if (this.valeur < this.maximum) this.valeur++;
  }

  decrementer(): void {
    if (this.valeur > this.minimum) this.valeur--;
  }

  reinitialiser(): void {
    this.valeur = 0;
  }
}