# TradeScope — état du projet

Dernière vérification : 7 décembre 2026

## État confirmé sur GitHub

- Dépôt : `petercleefnoelvil-ux/tradescope-app`
- Branche principale : `main`
- Dossier `docs/` présent avec `ROADMAP.md` et `BOOTSTRAP.md`
- À la racine, seul `README.md` et le dossier `docs/` sont présents.
- Aucun dossier `web/`, `package.json` ou code Next.js n'est actuellement visible sur `main`.

Important : le contenu local du Codespace peut être plus avancé que la branche GitHub. Il faut vérifier le terminal avant toute nouvelle installation.

## Prochaine action — dans GitHub Codespaces

Depuis le terminal, exécuter :

```bash
pwd
ls -la
```

Si le chemin est `/workspaces/tradescope-app` et que le dossier `web` n'existe pas, créer l'application :

```bash
npx create-next-app@latest web --yes
```

Puis :

```bash
cd web
npm run dev
```

Ouvrir l'onglet **Ports**, puis le port **3000** dans le navigateur.

Si `web/` existe déjà, ne pas relancer la création : vérifier plutôt :

```bash
cd web
npm install
npm run dev
```

## Décision technique

- Frontend : Next.js, React, TypeScript et Tailwind CSS.
- Graphiques : TradingView Lightweight Charts. La version stable vérifiée dans les notes officielles au 7 décembre 2026 est **5.3.0**.
- Backend/API et comptes : à décider après le premier MVP frontend.
- Ne pas intégrer de flux de marché en direct avant d'avoir choisi une source de données et vérifié ses conditions d'utilisation.

## Critère de réussite de cette étape

La page Next.js s'ouvre dans le navigateur via le port 3000. Aucune installation ni exécution n'est considérée comme terminée avant confirmation depuis le Codespace.
