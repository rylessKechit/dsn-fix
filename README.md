# DSN-Fix 🚀

> La solution qui corrige automatiquement vos erreurs DSN en 2 minutes au lieu de 3 heures chez le comptable.

[![Next.js](https://img.shields.io/badge/Next.js-14.0-black)](https://nextjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)](https://www.mongodb.com/)
[![Stripe](https://img.shields.io/badge/Stripe-Payments-blue)](https://stripe.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black)](https://vercel.com/)

## 🎯 Problème résolu

Chaque mois, **240 000 entreprises françaises** reçoivent des comptes-rendus d'anomalies DSN de l'URSSAF. La correction manuelle prend 2-3 heures et coûte 150-300€ chez un expert-comptable.

**DSN-Fix** analyse automatiquement ces erreurs et génère le fichier DSN corrigé en 2 minutes pour 49€.

## ✨ Fonctionnalités

- 📄 **Upload simple** : Glissez-déposez votre CRM d'anomalies
- 🔍 **Analyse instantanée** : Identification automatique des erreurs
- 💡 **Explications claires** : Chaque erreur traduite en français simple
- ⚡ **Correction automatique** : Génération du fichier DSN corrigé
- 💳 **Paiement sécurisé** : Via Stripe, facture automatique
- 📥 **Téléchargement immédiat** : Fichier prêt en 2 minutes

## 🛠 Stack Technique

- **Frontend** : Next.js 14 (App Router) + TypeScript
- **UI** : Shadcn/ui + Tailwind CSS
- **Database** : MongoDB Atlas
- **Paiement** : Stripe Checkout
- **PDF** : pdf-parse + jsPDF
- **Auth** : NextAuth.js (v2)
- **Hosting** : Vercel
- **Storage** : Uploadthing

## 🚀 Installation

```bash
# Cloner le repo
git clone https://github.com/your-username/dsn-fix.git
cd dsn-fix

# Installer les dépendances
npm install

# Configuration environnement
cp .env.example .env.local
# Remplir les variables (MongoDB, Stripe, etc.)

# Lancer en dev
npm run dev

# Build production
npm run build
npm start

📁 Structure du projet

dsn-fix/
├── src/
│   ├── app/
│   │   ├── (marketing)/          # Routes publiques
│   │   │   ├── page.tsx          # Landing page
│   │   │   ├── tarifs/
│   │   │   │   └── page.tsx
│   │   │   ├── comment-ca-marche/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── (app)/                # Routes application
│   │   │   ├── analyser/
│   │   │   │   └── page.tsx
│   │   │   ├── analyse/[id]/
│   │   │   │   └── page.tsx
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── api/
│   │   │   ├── upload/
│   │   │   │   └── route.ts
│   │   │   ├── analyze/
│   │   │   │   └── route.ts
│   │   │   ├── stripe/
│   │   │   │   ├── checkout/
│   │   │   │   │   └── route.ts
│   │   │   │   └── webhook/
│   │   │   │       └── route.ts
│   │   │   └── download/
│   │   │       └── route.ts
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   └── favicon.ico
│   ├── components/
│   │   ├── ui/                   # Shadcn components
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   ├── features/
│   │   │   ├── upload/
│   │   │   │   ├── UploadZone.tsx
│   │   │   │   └── FilePreview.tsx
│   │   │   ├── analysis/
│   │   │   │   ├── ErrorList.tsx
│   │   │   │   └── CorrectionPreview.tsx
│   │   │   └── payment/
│   │   │       └── CheckoutForm.tsx
│   │   └── shared/
│   │       ├── Logo.tsx
│   │       └── LoadingSpinner.tsx
│   ├── lib/
│   │   ├── mongodb.ts            # Connection DB
│   │   ├── dsn/
│   │   │   ├── parser.ts         # Parse PDF CRM
│   │   │   ├── analyzer.ts       # Analyse erreurs
│   │   │   ├── corrector.ts      # Génère corrections
│   │   │   └── generator.ts      # Génère nouveau DSN
│   │   ├── stripe/
│   │   │   ├── client.ts
│   │   │   └── checkout.ts
│   │   ├── utils/
│   │   │   ├── format.ts         # Formatters
│   │   │   └── validators.ts     # Zod schemas
│   │   └── constants/
│   │       ├── errors-dsn.ts     # Mapping erreurs
│   │       └── pricing.ts        # Prix
│   ├── models/
│   │   ├── Analysis.ts           # Schema analyse
│   │   ├── Payment.ts            # Schema paiement
│   │   └── User.ts              # Schema user (v2)
│   ├── hooks/
│   │   ├── useAnalysis.ts
│   │   └── useUpload.ts
│   └── types/
│       ├── index.d.ts
│       └── dsn.types.ts
├── public/
│   ├── images/
│   └── documents/
├── .env.local
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── components.json              # Config Shadcn
└── package.json


🔑 Variables d'environnement
env# MongoDB
MONGODB_URI=mongodb+srv://...

# Stripe
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_...

# Upload
UPLOADTHING_SECRET=sk_...
UPLOADTHING_APP_ID=...

# NextAuth (v2)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=...

# OpenAI (optionnel)
OPENAI_API_KEY=sk-...
💰 Modèle de pricing

One-shot : 49€ par analyse/correction
Abonnement (v2) : 29€/mois pour analyses illimitées
Entreprise (v3) : Sur devis, API dédiée

📈 Roadmap

 MVP - Analyse & correction basique
 Paiement Stripe intégré
 Dashboard client
 Abonnements récurrents
 API pour experts-comptables
 App mobile
 IA pour corrections complexes

🧪 Tests
bash# Tests unitaires
npm run test

# Tests E2E
npm run test:e2e

# Coverage
npm run test:coverage
🚢 Déploiement
Le projet est configuré pour un déploiement automatique sur Vercel :

Connecter le repo GitHub à Vercel
Configurer les variables d'environnement
Push sur main = déploiement automatique
```
