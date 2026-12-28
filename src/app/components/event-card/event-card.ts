import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventItem } from '../../models/event-item';

@Component({
  selector: 'app-event-card',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  // Données reçues du parent (EventList)
  event = input.required<EventItem>();
  favorite = input(false);

  // Événement envoyé au parent, avec l'id de la carte
  favoriteToggle = output<number>();

  onToggle(): void {
    this.favoriteToggle.emit(this.event().id);
  }
}
