# TradeScope — spécification de la première interface

Date de vérification : 8 décembre 2026

## Objectif du premier écran

Construire un tableau de bord responsive d'analyse de marché. Ce premier écran est une interface de démonstration : aucun cours affiché ne doit être présenté comme un prix réel tant qu'une source de données n'est pas connectée.

## Structure de l'écran

- **En-tête** : logo TradeScope, recherche d'actif, état du marché et menu utilisateur (visuel seulement au début).
- **Navigation latérale** : Marchés, Graphique, Watchlist, Journal.
- **Zone principale** : actif sélectionné, symbole, prix de démonstration clairement marqué, variation fictive.
- **Zone graphique** : emplacement du graphique en chandeliers; le composant sera ajouté dans un jalon séparé avec Lightweight Charts.
- **Panneau Watchlist** : symboles de départ EUR/USD, GBP/USD, XAU/USD et BTC/USD. Les variations restent des valeurs de démonstration clairement étiquetées.
- **Responsive** : navigation latérale réduite sur petit écran; watchlist sous le graphique sur mobile.

## Direction visuelle

- Fond principal : bleu nuit très sombre.
- Surfaces : bleu/gris légèrement plus clair.
- Texte principal : blanc cassé; texte secondaire : gris.
- Accent : turquoise pour les éléments actifs.
- Hausse : vert; baisse : rouge.
- Typographie : sans-serif lisible.
- Priorité à la lisibilité des prix et du graphique; éviter les effets décoratifs excessifs.

## Comportement MVP

1. Sélectionner un symbole dans la watchlist met à jour l'actif affiché.
2. Les boutons de timeframe sont visibles; ils ne prétendent pas charger des données avant que le moteur graphique soit installé.
3. Les commandes non encore implémentées sont désactivées ou portent la mention « bientôt ».
4. Les données statiques sont signalées « Démo — pas de données en direct ».

## Prochaine étape de développement

Après confirmation que le dossier `web/` existe dans Codespaces et que `npm run dev` démarre, modifier `web/src/app/page.tsx` et `web/src/app/globals.css` pour réaliser uniquement le shell responsive décrit ci-dessus.

## Contrôle d'acceptation

- La page s'ouvre sur le port 3000.
- Le tableau de bord reste lisible sur écran étroit.
- La watchlist et l'actif sélectionné sont cohérents.
- Aucun prix fictif n'est présenté comme un cours en direct.
