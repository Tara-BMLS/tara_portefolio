# Portfolio — Ibrahima Tara Barry

Portfolio professionnel dynamique construit en **React + Vite**, avec un espace d'administration
protégé pour éditer le contenu (profil, projets, formations, compétences) sans toucher au code.

## 🚀 Fonctionnalités

- ✨ Design premium avec mode sombre/clair
- 🎨 Glassmorphism et animations fluides (Framer Motion)
- 📱 100% responsive (mobile-first)
- 🔐 Espace `/admin` protégé par mot de passe (vérifié côté serveur)
- ✏️ Édition du profil, des projets, formations et compétences en temps réel
- 💬 Bouton WhatsApp flottant
- 📧 Formulaire de contact
- 🔝 Bouton retour en haut

## 🛠 Technologies

- **React 18** + **React Router** — SPA
- **Vite** — build & dev server
- **Framer Motion** — animations
- **Vercel Serverless Functions** — authentification admin côté serveur
- **Font Awesome** — icônes

## 📁 Structure

```
tara_portofolio/
├── api/                      # Fonctions serverless Vercel
│   ├── login.js               # Vérifie le mot de passe admin, pose un cookie de session
│   ├── logout.js               # Supprime le cookie de session
│   ├── session.js              # Indique si la session admin est valide
│   └── _lib/auth.js            # Signature/vérification des tokens de session (HMAC)
├── src/
│   ├── components/             # Composants du portfolio public
│   │   └── admin/               # Login + Dashboard admin (chargés à la demande)
│   ├── data/                    # Données par défaut (seed) : profil, projets, formations, compétences
│   ├── services/dataService.js  # Lecture/écriture des données (localStorage)
│   └── styles/globals.css       # Design system complet
├── public/img/                # Assets statiques (photo de profil, etc.)
└── vercel.json                 # Rewrite SPA
```

## 💾 Persistance des données

Les données éditées dans `/admin` sont sauvegardées dans le **localStorage du navigateur**
(pas de base de données). Elles ne sont donc pas partagées entre appareils/navigateurs — si tu
changes de machine, le portfolio revient aux données par défaut définies dans `src/data/*.json`.

## 🔐 Sécurité de l'espace admin

Le mot de passe admin n'est **jamais envoyé au navigateur** : il est vérifié côté serveur par une
fonction Vercel (`api/login.js`), qui pose ensuite un cookie de session `HttpOnly` signé (HMAC),
vérifié par `api/session.js` à chaque chargement de `/admin`.

Deux variables d'environnement sont nécessaires (voir `.env.example`) :

| Variable | Rôle |
|---|---|
| `ADMIN_PASSWORD` | Mot de passe pour accéder à `/admin` |
| `ADMIN_SESSION_SECRET` | Secret aléatoire utilisé pour signer les sessions |

À définir dans **Vercel → Project Settings → Environment Variables**, et localement dans un
fichier `.env.local` (non versionné) pour le dev.

## 💻 Développement local

```bash
npm install

# Portfolio seul (sans les routes /api) :
npm run dev

# Avec les routes /api (login/session/logout), nécessaire pour tester /admin :
npx vercel dev
```

## 🌐 Déploiement

Le site est hébergé sur **Vercel**.

## 📬 Contact

- **Email** : tarabmls24@gmail.com
- **LinkedIn** : [ibrahima-tara-barry](https://www.linkedin.com/in/ibrahima-tara-barry-799ba4329)
- **WhatsApp** : +224 623 26 78 13

---

Conçu avec ♥ par Ibrahima Tara Barry
