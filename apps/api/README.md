# API

Geplanter NestJS-Service für Authentifizierung, Profile, Live-Räume, Chat, Moderation und Verwaltung.

## Lokal starten

```bash
pnpm --filter @live-social/api start:dev
```

Die API enthält bewusst nur ein leeres NestJS-Modul. Externe Dienste und Secrets
werden erst nach den Produkt- und Datenmodellentscheidungen ergänzt.

Der lokale Health-Check ist unter `GET /health` verfügbar und antwortet mit
`{"service":"api","status":"ok"}`. `GET /rooms` liefert derzeit zwei
statische Live-Raum-Beispiele als Vorbereitung für die spätere Datenbankanbindung.
Neue Räume können lokal über `POST /rooms` mit `{ "title": "..." }` angelegt
werden.
