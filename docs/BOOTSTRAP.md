# TradeScope — démarrage du projet

Dernière vérification : 6 décembre 2026.

## État confirmé du dépôt

- `README.md` existe à la racine.
- `docs/ROADMAP.md` existe.
- `web/package.json` n'existe pas encore sur `main`.
- Le squelette Next.js n'est donc pas encore confirmé dans le dépôt distant. Le Codespace peut néanmoins contenir des fichiers non poussés.

## Étape à effectuer dans GitHub Codespaces

1. Ouvrir le terminal.
2. Vérifier le dossier courant :

```bash
pwd
```

Le résultat attendu est `/workspaces/tradescope-app`.

3. Vérifier que le dossier `web` n'existe pas déjà :

```bash
ls -la
```

4. S'il n'existe pas, créer l'application :

```bash
npx create-next-app@latest web --typescript --eslint --tailwind --app --src-dir --import-alias "@/*" --use-npm --disable-git --yes
```

Si `web` existe déjà, ne relance pas cette commande : vérifier d'abord son contenu avec `ls -la web`.

5. Lancer le serveur :

```bash
cd web
npm run dev
```

6. Dans Codespaces, ouvrir l'onglet **Ports**, puis le port **3000**.

## Vérifier et enregistrer le résultat

Dans un second terminal, depuis la racine du dépôt :

```bash
git status --short
```

Après vérification du site, enregistrer le projet :

```bash
git add .
git commit -m "Create TradeScope Next.js app"
git push
```

Ne faire le commit que si la page fonctionne et que les fichiers attendus sont présents.

## Versions à vérifier au moment de l'installation

Au 6 décembre 2026, les sources consultées indiquent Next.js 16.5.0 comme dernière version stable et Lightweight Charts 5.3.0 comme dernière version publiée. La commande `@latest` installe la version stable courante de create-next-app et de ses dépendances au moment de l'exécution ; vérifier ensuite `web/package.json` avant de figer les versions dans la documentation.
