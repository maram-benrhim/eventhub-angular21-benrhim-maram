import { EventItem } from '../models/event-item';

// Données de l'application : tout est défini côté client, sans API.
// Elles sont dans un fichier séparé car EventList et EventDetails en ont besoin.
export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2027-01-16',
    place: 'Campus, salle B12',
    price: 0,
    imageUrl: 'assets/typescript.svg',
    description:
      'Découverte de TypeScript : types, interfaces et classes. Chaque participant réalise un petit programme avec son ordinateur.',
  },
  {
    id: 2,
    title: 'Conférence sur l’intelligence artificielle',
    category: 'Conférence',
    date: '2027-01-28',
    place: 'Amphithéâtre A',
    price: 10,
    imageUrl: 'assets/ia.svg',
    description:
      'Présentation des usages actuels de l’IA, suivie d’une séance de questions et réponses avec les intervenants.',
  },
  {
    id: 3,
    title: 'Tournoi de football',
    category: 'Sport',
    date: '2027-02-06',
    place: 'Stade universitaire',
    price: 5,
    imageUrl: 'assets/football.svg',
    description:
      'Tournoi par équipes de sept joueurs, ouvert à tous les niveaux. Les maillots sont fournis sur place.',
  },
  {
    id: 4,
    title: 'Rencontre avec les anciens étudiants',
    category: 'Rencontre',
    date: '2027-02-18',
    place: 'Foyer des étudiants',
    price: 0,
    imageUrl: 'assets/rencontre.svg',
    description:
      'Des diplômés racontent leur parcours et répondent aux questions sur les stages et le premier emploi.',
  },
  {
    id: 5,
    title: 'Atelier photographie',
    category: 'Atelier',
    date: '2027-03-04',
    place: 'Studio du campus',
    price: 15,
    imageUrl: 'assets/photo.svg',
    description:
      'Apprendre à régler son appareil, à composer une image et à utiliser la lumière naturelle. Téléphones acceptés.',
  },
  {
    id: 6,
    title: 'Compétition de programmation',
    category: 'Compétition',
    date: '2027-03-20',
    place: 'Laboratoire informatique',
    price: 20,
    imageUrl: 'assets/code.svg',
    description:
      'Cinq heures pour résoudre une série de problèmes en équipe de trois. Des prix récompensent les trois premières équipes.',
  },
  {
    id: 7,
    title: 'Course solidaire',
    category: 'Sport',
    date: '2027-04-11',
    place: 'Parc de la ville',
    price: 0,
    imageUrl: 'assets/course.svg',
    description:
      'Course ou marche de cinq kilomètres au profit d’une association locale. Inscription le jour même.',
  },
];
