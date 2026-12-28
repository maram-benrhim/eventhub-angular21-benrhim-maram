import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../../data/events';

@Component({
  selector: 'app-event-details',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  // Rempli par le routeur avec le paramètre :id (même nom obligatoire).
  // Un paramètre d'URL est toujours une chaîne de caractères.
  id = input.required<string>();

  // undefined si aucun événement ne correspond
  event = computed(() => EVENTS.find((e) => e.id === Number(this.id())));
}
