# Safema — La sécurité devient une culture

Plateforme SaaS interactive de prévention des risques professionnels, de sensibilisation et d'engagement collectif en entreprise.

---

## 1. Installation et lancement

Prérequis : **Node.js 18+** et **npm**.

```bash
npm install
npm run dev
```

L'application démarre immédiatement en mode démonstration sans aucune variable d'environnement ni base de données externe.

### Commandes disponibles

- `npm run dev` : Lance le serveur de développement Vite.
- `npm run build` : Vérifie le typage TypeScript (`tsc -b`) et génère le build de production (`vite build`).
- `npm run lint` : Exécute le linter (`oxlint`).
- `npm run preview` : Prévisualise le build de production en local.

---

## 2. Architecture du projet

```text
safema/
├── public/assets/
│   ├── branding/          # Logo officiel Safema
│   ├── hero/              # Photographie de l'en-tête d'accueil
│   └── zones/             # Visuels des zones industrielles
├── src/
│   ├── app/router.tsx     # Routes publiques, collaborateur et HSE + gardes démo
│   ├── components/
│   │   ├── layout/        # EmployeeLayout et HseLayout (sidebar + nav mobile)
│   │   └── ui/            # Composants réutilisables (Button, Card, Modal, Toast...)
│   ├── data/seed.ts       # Jeu de données réaliste en français
│   ├── lib/labels.ts      # Libellés FR, barème, parseur QR et compression image
│   ├── pages/
│   │   ├── public/        # LandingPage, LoginPage, ZonePublicPage (/zones/:id)
│   │   ├── employee/      # Dashboard, Formation, Signalements, League, Scanner QR...
│   │   └── hse/           # Pilotage HSE, Signalements, Actions, Signalétique QR, Stats...
│   ├── repositories/
│   │   ├── interfaces/    # Contrat asynchrone ISafemaRepository
│   │   └── local/         # Implémentation LocalStorage (LocalSafemaRepository)
│   ├── stores/            # Store Zustand (useSafemaStore.ts)
│   └── types/             # Interfaces TypeScript strictes
└── README.md
```

---

## 3. Comptes de démonstration disponibles

Aucun mot de passe n'est requis sur `/login`. Un sélecteur rapide dans la barre latérale/supérieure permet de basculer à tout moment entre les deux espaces :

- **Espace collaborateur** :
  - *Karim Benali* (Département Production, `SFM-1042`) — profil par défaut
  - *Amina Ziani* (Département Maintenance, `SFM-1088`)
  - *Mehdi Kettani* (Département Logistique, `SFM-1104`)
  - *Sara Ouazzani* (Département Qualité, `SFM-1129`)
  - *Tariq Fassi* (Département Administration, `SFM-1155`)
- **Espace responsable HSE** :
  - *Nadia El Mansouri* (Responsable HSE, `HSE-0012`)

---

## 4. Signalétique QR & Scanner interactif

- **Génération et impression (`/hse/signage`)** : Chaque zone industrielle possède un QR code unique pointant vers `/zones/:id`, généré via `qrcode.react`. Le responsable HSE peut modifier les consignes d'une zone, télécharger le QR code en PNG ou imprimer un panneau haute visibilité prêt à afficher.
- **Scanner QR (`/app/scan`)** : Propulsé par `html5-qrcode`, le scanner accepte :
  1. La caméra du smartphone ou la webcam de l'ordinateur.
  2. L'importation d'une image contenant un QR code (solution de repli sans caméra).
  3. Un accès rapide de simulation pour les démonstrations devant jury.
- **Sécurité des URL scannées** : Seuls les codes correspondant à une zone Safema enregistrée (`/zones/:id`) sont ouverts ; les liens externes arbitraires sont rejetés avec un message explicite.

### Prérequis d'accès à la caméra

Les navigateurs modernes exigent un contexte sécurisé pour accéder à la caméra :
- `http://localhost` en développement local, ou
- **HTTPS** pour une démonstration multi-appareils sur smartphone.

---

## 5. Scénario complet de démonstration jury

1. Ouvrir la page d'accueil `/` et cliquer sur **Accéder à la démonstration**.
2. Entrer dans l'**Espace collaborateur** (*Karim Benali — Production*).
3. Compléter la simulation **« Fuite d'eau près d'une machine »** dans **Formation** et observer le gain de points (+15 pts).
4. Aller dans **Scanner un QR code** (`/app/scan`) et scanner (ou importer/simuler) le QR code d'une zone d'un autre département (ex. *Zone de stockage — Logistique* ou *Atelier de maintenance*).
5. Constater l'affichage de l'alerte inter-départements : *« Vous entrez dans une zone différente de votre département habituel... »*.
6. Cliquer sur **« J'ai pris connaissance des consignes »** puis sur **« Signaler un danger »**.
7. Soumettre un signalement (ex. fuite d'eau / risque de glissade) avec description et photo optionnelle.
8. Cliquer sur **« Basculer vers Espace HSE »**.
9. Consulter la notification HSE, ouvrir le signalement, assigner une action corrective, puis cliquer sur **« Résoudre et valider »**.
10. Revenir sur l'**Espace collaborateur** et vérifier la mise à jour du statut, des points (+30 pts / +50 pts), des notifications et du classement dans **Safety League**.
11. Le bouton **« Réinitialiser »** en haut de l'interface permet de restaurer les données initiales à tout moment.

---

## 6. Limites du stockage local (LocalStorage)

Dans cette version MVP sans backend, toutes les données (signalements, photos compressées, points, actions correctives, notifications) sont stockées dans le `localStorage` du navigateur :
- Les modifications persistent après rafraîchissement de la page sur le même navigateur.
- Les données ne sont pas synchronisées entre deux navigateurs ou appareils différents.
- Une image très volumineuse est automatiquement redimensionnée avant sauvegarde pour préserver le quota du navigateur.

---

## 7. Évolution vers Supabase (Production)

La couche d'accès aux données est isolée derrière l'interface asynchrone `ISafemaRepository` (`src/repositories/interfaces/ISafemaRepository.ts`). Pour passer en production :
1. Implémenter `SupabaseSafemaRepository` avec les mêmes méthodes asynchrones.
2. Activer **Supabase Auth** pour l'authentification réelle des collaborateurs.
3. Utiliser **PostgreSQL + Row Level Security (RLS)** pour l'isolation des rôles et départements.
4. Utiliser **Supabase Storage** pour les photos de signalements et **Supabase Realtime** pour les notifications et tableaux de bord temps réel.
5. Faire valider l'ensemble des contenus sécurité par le service HSE avant mise en production.
