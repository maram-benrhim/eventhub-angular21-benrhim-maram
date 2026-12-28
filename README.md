# EventHub

Mini-projet Angular 21 réalisé par **Maram Benrhim**.

## Description

EventHub présente les activités d'une association étudiante : ateliers, conférences, rencontres, sport et compétitions. On peut parcourir les événements, les filtrer, consulter leurs détails et choisir des favoris. Tout se passe côté client : les données sont définies en TypeScript, sans API ni base de données.

## Versions utilisées

| Outil | Version |
| --- | --- |
| Angular | 21.2 |
| Angular CLI | 21.2 |
| TypeScript | 5.9 |
| Node.js | 22 |

## Installation et lancement

```bash
git clone https://github.com/maram-benrhim/eventhub-angular21-benrhim-maram.git
cd eventhub-angular21-benrhim-maram
npm install
npm start
```

L'application est ensuite disponible sur http://localhost:4200.

## Structure des composants

| Composant | Rôle |
| --- | --- |
| `App` | Composant racine. Il affiche le `Header` et le `<router-outlet>`. |
| `Header` | Affiche le titre de l'application et le menu. Le lien de la page active est mis en évidence avec `routerLinkActive`. |
| `EventList` | Affiche la liste des événements et gère les filtres. Il met à jour les favoris et leur compteur. |
| `EventCard` | Affiche un événement reçu avec `input()`. Il signale le clic sur le bouton favori à `EventList` avec `output()`. |
| `EventDetails` | Lit l'identifiant dans l'URL et affiche l'événement correspondant. Il affiche un message si l'identifiant n'existe pas. |
| `About` | Présente l'application. Il est chargé à la demande (lazy loading). |
| `NotFound` | S'affiche quand l'URL ne correspond à aucune route. |

Autres fichiers :

- `models/event-item.ts` : interface d'un événement
- `data/events.ts` : les 7 événements, partagés par `EventList` et `EventDetails`
- `services/favorites.ts` : Signal des favoris, conservé quand on change de page

## Routes

| URL | Page |
| --- | --- |
| `/` | Redirection vers `/events` |
| `/events` | Liste des événements |
| `/events/:id` | Détails d'un événement |
| `/about` | À propos (lazy loading avec `loadComponent()`) |
| `**` | Page introuvable |

## Fonctionnalités réalisées

- Liste de 7 événements avec image, date, prix et catégorie
- Filtre par catégorie et filtre « Mes favoris »
- Ajout et retrait des favoris, avec compteur
- Page de détails avec gestion des identifiants inexistants
- Message « Aucun événement disponible » quand la liste est vide
- Interface adaptée à l'ordinateur et au téléphone

Les favoris sont gardés en mémoire pendant la visite. Ils sont perdus si on recharge la page.

## Tests manuels

| Cas | Action | Résultat attendu |
| --- | --- | --- |
| Affichage initial | Ouvrir `/` | Redirection vers `/events`, 7 cartes |
| Filtre | Cliquer sur « Atelier » | 2 cartes |
| Liste vide | Cliquer sur « Mes favoris » sans favori | « Aucun événement disponible » |
| Favoris | Ajouter puis retirer un favori | Le bouton et le compteur changent |
| Détail | Cliquer sur « Voir les détails » | Page de l'événement choisi |
| Identifiant inexistant | Ouvrir `/events/999` | « Événement introuvable » |
| Lien actif | Changer de page | Le lien de la page active est mis en évidence |
| URL inconnue | Ouvrir `/test` | « Page introuvable » |
| Lazy loading | Ouvrir l'onglet Network, puis cliquer sur « À propos » | Un fichier `chunk-....js` est téléchargé |

## Captures d'écran

### Liste des événements

![Liste des événements](docs/liste.png)

### Filtre par catégorie

![Filtre Sport](docs/filtre.png)

### Détails d'un événement

![Détails d'un événement](docs/detail.png)

### Affichage sur téléphone

![Affichage mobile](docs/mobile.png)
