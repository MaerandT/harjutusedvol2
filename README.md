# Register

Väike veebirakendus (Node.js + Express + PostgreSQL): nimede lisamine ja nimekiri.

## Käivitamine

```bash
npm install
DATABASE_URL="postgresql://..." npm start
```

Ava http://localhost:3000. Tabel `inimesed` luuakse esimesel käivitusel automaatselt.

## Render

- Build Command: `npm install`
- Start Command: `npm start`
- Keskkonnamuutuja `DATABASE_URL` = Render Postgresi Internal Database URL
