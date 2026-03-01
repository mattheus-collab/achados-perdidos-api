# achados-perdidos-api

API REST em Node.js + Express + MongoDB (Mongoose) para integrar com FlutterFlow.

## Rodar local
1) Suba o MongoDB (local ou Atlas)
2) Configure o .env (opcional)

```bash
npm install
cp .env.example .env
npm run dev
```

Base URL: `http://localhost:3000`

## Rotas
- POST /items
- GET /items?tipo=&status=&search=
- GET /items/:id
- PATCH /items/:id/status
- DELETE /items/:id
- GET /stats
