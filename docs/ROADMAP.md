# TradeScope — feuille de route MVP

## État au 5 décembre 2026

Le dépôt contient actuellement le README initial. Le squelette Next.js n'est pas encore visible sur la branche principale. Ne pas considérer l'application comme installée ou déployée.

## Stack retenue

- Next.js 16.5.0 (version stable vérifiée le 5 décembre 2026)
- React + TypeScript
- Tailwind CSS 4.x
- TradingView Lightweight Charts 5.3.0
- GitHub Codespaces pour le développement
- FastAPI et Supabase uniquement lorsque le MVP nécessitera un backend et des comptes.

## Bootstrap

Depuis la racine du dépôt, dans Codespaces :

```bash
npx create-next-app@latest web --typescript --eslint --tailwind --app --src-dir --import-alias "@/*" --use-npm --disable-git --yes
```

Puis :

```bash
cd web
npm run dev
```

Ouvrir le port 3000 dans l'onglet Ports de Codespaces.

## Jalons

1. [ ] Générer et lancer le squelette Next.js.
2. [ ] Construire le shell responsive TradeScope (navigation, barre d'actifs, watchlist).
3. [ ] Ajouter le graphique en chandeliers avec données de démonstration clairement étiquetées.
4. [ ] Ajouter les timeframes et la sélection d'actifs.
5. [ ] Ajouter les indicateurs et outils de dessin.
6. [ ] Brancher une source de données de marché avec ses limites et conditions d'utilisation documentées.
7. [ ] Ajouter alertes, comptes et journal de trading.
8. [ ] Ajouter des outils d'analyse SMC/IA avec explications et contrôles.

## Règles du projet

- Ne jamais présenter des données fictives comme des cours en temps réel.
- Ne jamais affirmer qu'un build, un test ou un déploiement a réussi sans l'avoir exécuté.
- Garder les secrets API côté serveur, jamais dans le navigateur.
- Construire un petit jalon vérifiable à la fois.
