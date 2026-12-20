# Mobile App

Geplanter Expo-/React-Native-Client für Feed, Live-Räume, Chat, Profile und Moderation.

## Lokal starten

```bash
pnpm --filter @live-social/mobile start
```

Die App enthält bewusst nur einen minimalen Expo-Screen ohne externe Dienste
oder Secrets.

Der Live-Tab lädt lokale Räume von `GET http://localhost:3000/rooms`.
