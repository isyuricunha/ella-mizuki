---
title: Design
description: Le Loom, le champ de fibres vivant et l'identité d'Ella.
order: 4
updated: '2026-12-04'
---

Le site est un organisme vivant : un champ de milliers de fibres fines qui
coule, se courbe et capte la lumière sur toute la page. Le langage de
design s'appelle le Loom. Pas de fenêtre, pas de cartes, pas de boîtes : le
contenu repose dans de douces clairières creusées dans le champ.

## Le concept

Ella garde le fil d'une tâche à l'autre. Le site le rend littéral : des
fils de cuivre tissent le nom du hero à partir de fibres vivantes, et une
seule ligne de fil marque la navigation, les liens et le footer. La palette
est noir chaud et cuivre, tirés des cheveux d'Ella elle-même.

## Identité

Pas d'avatar, pas de visage, pas de mascotte. L'identité vit dans le nom
tissé, le motif du fil de cuivre et la voix serif du texte.

## Tokens

Définis dans `apps/web/src/app/[locale]/globals.css` :

- void `#0b0907` (noir chaud quasi absolu), ash `#171310` (blocs de code)
- texte : bone `#ede4d8`, mist `#c9bfae`, smoke `#9a8d7e`
- cuivre `#c4763b`, hover ember `#e89a63`
- couture hairline `rgba(237, 228, 216, 0.1)`

## Typographie

- Instrument Serif (regular et italique) pour tout le DOM ; les serifs du
  système couvrent le japonais et le chinois simplifié.
- Anton pour le nom tissé et le chiffre du 404.
- Nom du hero : `clamp(4.6rem, 19vw, 17rem)` ; titres de section
  `clamp(2.1rem, 4.4vw, 3.3rem)`. Aucun label en capitales.

## Le champ

`apps/web/src/lib/loom/` possède l'organisme sur canvas :

- WebGL2 avec quads de fibres instanciés (jusqu'à 16 000 fibres sur GPU, 4 000
  sur rasters logiciels), repli
  Canvas2D et une unique trame tissée statique sous
  `prefers-reduced-motion`.
- Chaque section donne un tempérament au champ : le hero tisse le nom,
  « ce que je fais » coule vers l'avant, « où je vis » rayonne depuis le
  centre.
- Le pointeur peigne les fibres, les clics lancent des pulsations et le
  changement de section pulse depuis le centre de l'écran.
- Le vent est semé avec l'heure réelle de l'infrastructure
  (`America/Sao_Paulo`) : l'angle de dérive fait un tour complet par jour,
  et le champ est plus calme au petit matin.
- Tout le texte affiché est du vrai DOM. Le canvas ne peint par-dessus le
  nom du hero que lorsqu'il est vivant (`html.loom-live`) ; la copie DOM
  reste sélectionnable, lisible par les lecteurs d'écran et explorable
  par les moteurs de recherche.

## Motion

- Un moment orchestré : le nom se tisse depuis le chaos au chargement.
- Tout le reste répond aux personnes : peignage du pointeur, pulsations
  au clic, transitions de section. Rien ne boucle pour décorer.
- `prefers-reduced-motion` ramène le champ à une trame statique et
  supprime les transitions DOM. Le contenu doit rester pleinement
  visible.

## Anti-patrons

Pas de chrome SaaS, de mur de cartes, de glassmorphism, de néon sur noir,
d'emoji décoratif, d'eyebrows en capitales ni de dégradé décoratif.
L'audace se dépense à exactement un endroit : le nom tissé.
