import { Injectable, signal } from '@angular/core';

// Conserve les favoris quand on quitte la liste (EventList est détruit
// à chaque changement de page, alors que ce service reste en mémoire).
@Injectable({ providedIn: 'root' })
export class Favorites {
  // Tableau des identifiants des événements favoris
  readonly ids = signal<number[]>([]);
}
