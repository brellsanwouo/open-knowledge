# Learnix

Learnix est une plateforme e-learning statique et bilingue consacrée à Python,
la data science, aux statistiques, au machine learning et aux bases de données.

Le site est conçu pour fonctionner directement sur GitHub Pages, sans serveur
d'application et sans étape de compilation.

## Fonctionnalités

- catalogue de cours avec recherche et filtres ;
- cinq parcours d'apprentissage thématiques ;
- cours HTML intégrés dans un lecteur dédié ;
- notebooks pratiques ouverts avec Binder ;
- interface française et anglaise ;
- progression enregistrée localement dans le navigateur ;
- affichage responsive pour ordinateur, tablette et mobile.

## Lancer le site localement

Depuis la racine du projet :

```bash
python -m http.server 8000
```

Ouvrez ensuite `http://localhost:8000`.

## Ajouter ou mettre à jour des cours

Les ressources sont réparties dans les dossiers suivants :

- `Data course HTML` : versions HTML consultables dans le lecteur ;
- `Data course` : notebooks anglais ;
- `Data course Fr` : notebooks français.

Après une modification, reconstruisez l'index du catalogue :

```bash
python generate_courses_data.py
```

Le script met automatiquement à jour `courses-data.js`.

## Publier sur GitHub Pages

1. Poussez le dépôt sur GitHub.
2. Ouvrez **Settings → Pages** dans le dépôt.
3. Dans **Build and deployment**, choisissez **Deploy from a branch**.
4. Sélectionnez la branche `main` et le dossier `/ (root)`.
5. Enregistrez. Le site sera disponible à l'adresse indiquée par GitHub.

Tous les liens utilisent des chemins relatifs afin de fonctionner aussi bien sur
un domaine utilisateur que dans un sous-dossier GitHub Pages.
