# live-social

Eigenständige Social-Livestreaming-App (Arbeitsname), getrennt vom Projekt `social-ai`.

## Foundation

- `apps/mobile` — minimale React-Native-/Expo-TypeScript-App
- `apps/api` — minimale NestJS-TypeScript-API
- `packages/*` — gemeinsam genutzte TypeScript-Pakete

## Lokaler Start

```bash
pnpm install
pnpm typecheck
```

Einzelne Apps können mit `pnpm --filter @live-social/mobile start` bzw.
`pnpm --filter @live-social/api start:dev` gestartet werden.

Aktuell enthält das Repository absichtlich nur die Monorepo-Struktur. LiveKit und Supabase werden erst nach den grundlegenden Produkt- und Datenmodellentscheidungen ergänzt.

## Abgrenzung

Dieses Repository ist unabhängig von `~/Developer/social-ai`.
