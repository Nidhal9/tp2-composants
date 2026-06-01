import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Tache {
  id: number;
  titre: string;
  terminee: boolean;
}

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class TodoListComponent {
  nouvelleTache = '';
  compteur = 3;

  taches: Tache[] = [
    { id: 1, titre: 'Apprendre Angular', terminee: false },
    { id: 2, titre: 'Faire ce TP', terminee: true },
    { id: 3, titre: 'Créer une application', terminee: false }
  ];

  get tachesRestantes(): number {
    return this.taches.filter(t => !t.terminee).length;
  }

  ajouterTache(): void {
    if (this.nouvelleTache.trim()) {
      this.compteur++;
      this.taches.push({
        id: this.compteur,
        titre: this.nouvelleTache.trim(),
        terminee: false
      });
      this.nouvelleTache = '';
    }
  }

  toggleTache(tache: Tache): void {
    tache.terminee = !tache.terminee;
  }

  supprimerTache(id: number): void {
    this.taches = this.taches.filter(t => t.id !== id);
  }
}