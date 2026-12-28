import { Component, computed, inject, signal } from '@angular/core';
import { EVENTS } from '../../data/events';
import { EventItem } from '../../models/event-item';
import { Favorites } from '../../services/favorites';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  // Liste complète des événements
  events = signal<EventItem[]>(EVENTS);

  // Catégories des boutons de filtre, sans doublons
  categories = computed(() => ['Tous', ...new Set(this.events().map((e) => e.category))]);

  // État des filtres
  selectedCategory = signal('Tous');
  onlyFavorites = signal(false);

  // Favoris : le Signal vient du service, le compteur en est dérivé
  favorites = inject(Favorites).ids;
  favoritesCount = computed(() => this.favorites().length);

  // Recalculée automatiquement quand un filtre ou les favoris changent
  filteredEvents = computed(() =>
    this.events().filter((event) => {
      const categoryOk =
        this.selectedCategory() === 'Tous' || event.category === this.selectedCategory();
      const favoriteOk = !this.onlyFavorites() || this.isFavorite(event.id);
      return categoryOk && favoriteOk;
    }),
  );

  isFavorite(id: number): boolean {
    return this.favorites().includes(id);
  }

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  toggleOnlyFavorites(): void {
    this.onlyFavorites.update((value) => !value);
  }

  // Appelée quand EventCard émet son output : retire l'id s'il existe, sinon l'ajoute
  toggleFavorite(id: number): void {
    this.favorites.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
  }
}
