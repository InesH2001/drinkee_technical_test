# Flashboard - Mini-app Événements

## Stack Technique

### Backend

- NestJS + TypeScript
- Swagger (documentation API)

### Frontend

- Next.js + React + TypeScript
- Shadcn/ui + Tailwind CSS
- Recharts (graphiques)

## Lancer le projet

### Avec Docker (recommandé)

```bash
docker-compose up --build
```

### En local

**Backend :**

```bash
cd backend
npm install
npm run start:dev
```

**Frontend :**

```bash
cd frontend
npm install
npm run dev
```

## URLs

- **Frontend :** http://localhost:3000
- **Backend API :** http://localhost:3001/events
- **Swagger :** http://localhost:3001/api

## Structure Frontend

- `src/lib/api.ts` : Client API (appels HTTP)
- `src/types/index.ts` : Types TypeScript partagés
- `src/app/page.tsx` : Page principale avec filtres et graphiques

## Fonctionnalités

- Affichage tableau des événements
- Filtres par lieu et date (calendrier)
- Statistiques (Total Litres, CA)
- Graphiques (bar chart)
- Gestion loading/erreurs

## Image Docker

L'image backend est disponible sur le registre privé :

```bash
docker pull harbor.mydrinkee.com/devtest/ines:v1.0.0
```
