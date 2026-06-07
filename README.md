# Site EXIPEB (version codée)

Site vitrine en HTML/CSS/JS, servi par un petit serveur Express qui gère aussi
l'envoi du formulaire de contact par email.

## Installation

```
npm install
```

## Configuration de l'envoi d'email

1. Copiez `.env.example` vers `.env`
2. Renseignez vos identifiants SMTP réels (ceux fournis par votre hébergeur
   d'emails, ou un compte Gmail avec un "mot de passe d'application") :
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
   - `CONTACT_TO` : adresse qui recevra les demandes (par défaut `info@exipeb.be`)

Tant que `.env` n'est pas configuré, le serveur fonctionne quand même : les
demandes du formulaire sont simplement affichées dans la console au lieu
d'être envoyées par email (mode test), ce qui permet de tester le site sans
identifiants.

**Ne partagez jamais votre fichier `.env`** : il contient vos identifiants et
n'est pas suivi par git (voir `.gitignore`).

## Lancer le site en local

```
npm start
```

Puis ouvrez http://localhost:3000

## Déploiement

Ce site nécessite un hébergement capable de faire tourner Node.js (à cause du
formulaire de contact) — par exemple Render, Railway, ou tout VPS/hébergeur
Node. Un simple hébergement de fichiers statiques ne suffira pas.

Sur la plateforme choisie :
1. Déployez le contenu de ce dossier
2. Renseignez les variables d'environnement (`SMTP_HOST`, `SMTP_PORT`,
   `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO`) dans les paramètres de la
   plateforme (jamais dans le code)
3. La commande de démarrage est `npm start`
