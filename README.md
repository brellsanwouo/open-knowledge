# Site Brell SANWOUO

Site statique pour presenter les cours de Brell SANWOUO avec deux modes:

- `index.html`: page d'entree pour choisir le mode.
- `static.html`: apprentissage statique (cours HTML uniquement).
- `interactive.html`: apprentissage interactif (notebooks IPYNB via JupyterLab).
- `courses-data.js`: liste generee des cours.

## Lancer en local

Depuis le dossier `open-knowledge` (racine du projet):

```bash
python -m http.server
```

Puis ouvrez `http://localhost:8000/`.

## JupyterLab (mode interactif)

Lancez JupyterLab dans `open-knowledge`, puis ouvrez `interactive.html`.
Vous pouvez modifier l'URL de JupyterLab directement dans l'interface.
Si JupyterLab est lance ailleurs, renseignez le champ "Dossier Jupyter"
avec le chemin relatif depuis la racine Jupyter.

Si le navigateur affiche "localhost a refuse la connexion", cela signifie
que JupyterLab n'est pas lance sur cette adresse. Exemple de lancement:

```bash
cd /home/bsanwouo/Documents/SCX_Prime/Personnel/Bibliothèque/Livre/Learnix content/open-knowledge
jupyter lab --no-browser --port=8888
```

Puis copiez l'URL complete (avec le token) dans le champ JupyterLab.

Note: un site statique ne peut pas demarrer JupyterLab automatiquement.
Il faut lancer JupyterLab manuellement, puis utiliser l'URL correspondante.

## Mettre a jour la liste des cours

```bash
python generate_courses_data.py
```

## Arborescence attendue

Le script suppose que les dossiers suivants sont au meme niveau que
`index.html`:

- `Data course HTML`
- `Data course`
- `Data course Fr`
