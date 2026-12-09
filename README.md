# Site web de l'Université d'Anôsy

Site vitrine statique (HTML, CSS, JavaScript sans framework) pour l'Université d'Anôsy, Taolagnaro (Fort-Dauphin), Madagascar.

## Contenu

- Accueil, présentation, historique (2004 à 2025)
- Formations : 3 domaines, 6 mentions, parcours Licence et Master
- **Espace Concours** : étapes, centre de documents filtrable par filière et par type (consulter / télécharger), liste de pièces à cocher (gardée dans le navigateur)
- Gouvernance, campus, contact
- Menu adapté au mobile (bouton « Menu » sous 900 px)

## Structure

```
index.html        page unique
css/style.css     styles (couleurs du logo : bleu marine, or, crème)
js/data.js        données : formations, documents du concours, pièces, équipe
js/main.js        comportement de la page
img/              logo et photos du campus
docs/             fichiers téléchargeables du concours
```

## Lancer en local

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```
python3 -m http.server 8000
```

puis aller sur http://localhost:8000.

## Mettre à jour les documents du concours

Les fichiers de `docs/` sont **provisoires** : remplacez-les par les documents officiels en gardant le même nom de fichier.

Pour ajouter un document, ajoutez une ligne dans le tableau `DOCS` de `js/data.js` :

```js
{t:"Calendrier du concours", k:"Avis", f:"*", fmt:"PDF", s:"120 Ko", file:"docs/calendrier.pdf"}
```

- `f` : `"*"` pour toutes les filières, sinon l'identifiant de la mention (`AGRO`, `TEMT`, `TEMTM`, `GAM`, `ENS`, `DSP`, `GME`)
- `k` : type affiché dans les filtres (`Avis`, `Formulaire`, `Dossier`, `Programme`, `Annales`, `Règlement`)
- `s` : taille affichée (à ajuster aux vrais fichiers)
- `file` : facultatif ; sinon le nom est déduit du titre (sans accents, en minuscules, avec des tirets)

Les aperçus « Consulter » et les épreuves par mention (`PROG`) sont des contenus d'exemple à valider.

## À compléter

- Responsable de la mention Gestion et Management d'entreprise
- Dates officielles du concours
- La photo du bandeau (`img/campus-hero.jpg`) semble être une image de projet : à remplacer si besoin par une photo du bâtiment actuel

## Hébergement

Site statique : fonctionne sur GitHub Pages, Netlify ou tout serveur web. Il peut aussi servir de base à un thème Odoo 18 (sections → snippets QWeb, `data.js` → modèles Odoo).
