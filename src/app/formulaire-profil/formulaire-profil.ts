import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulaire-profil',
  templateUrl: './formulaire-profil.html',
  styleUrls: ['./formulaire-profil.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class FormulaireProfilComponent {
  profil = {
    prenom: '',
    nom: '',
    age: 0,
    email: '',
    biographie: '',
    theme: 'clair'
  };

  getInitiales(): string {
    const p = this.profil.prenom ? this.profil.prenom[0] : '?';
    const n = this.profil.nom ? this.profil.nom[0] : '?';
    return (p + n).toUpperCase();
  }
}