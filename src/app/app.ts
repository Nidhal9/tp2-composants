import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarteComponent } from './carte/carte';
import { CompteurComponent } from './compteur/compteur';
import { FormulaireProfilComponent } from './formulaire-profil/formulaire-profil';
import { TodoListComponent } from './todo-list/todo-list';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CarteComponent,
    CompteurComponent,
    FormulaireProfilComponent,
    TodoListComponent
  ]
})
export class AppComponent {
  // Partie 2 - Interpolation
  prenom = 'Marie';
  nom = 'Dupont';
  age = 28;
  email = 'marie.dupont@email.com';
  score = 95;

  getFullName(): string {
    return this.prenom + ' ' + this.nom;
  }

  getCategorie(): string {
    return this.score >= 80 ? 'Excellent' : 'Bien';
  }

  // Partie 3 - Property Binding
  images = [
    { src: 'https://picsum.photos/200/150?random=1', alt: 'Image 1', titre: 'Paysage' },
    { src: 'https://picsum.photos/200/150?random=2', alt: 'Image 2', titre: 'Architecture' },
    { src: 'https://picsum.photos/200/150?random=3', alt: 'Image 3', titre: 'Nature' }
  ];
  imageSelectionnee = this.images[0];
  boutonDesactive = false;

  // Partie 3 - Event Binding
  textesSaisi = '';

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.textesSaisi = input.value;
  }
}