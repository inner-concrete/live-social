# Produktentscheidungen und offene Punkte

## Festgelegt

- Arbeitsname: `live-social`
- Eigenständiges Repository, getrennt von `social-ai`
- Monorepo mit pnpm und TypeScript
- Mobile Zielplattform: React Native mit Expo
- Backend-Ziel: NestJS
- Später geplante Infrastruktur: LiveKit für Echtzeitmedien, Supabase für Auth/Daten/Storage
- Erste Foundation enthält keine externen Dienste und keine Secrets
- Die Foundation verwendet Expo SDK 52 und NestJS 11 mit minimalen Startpunkten
  und ohne domänenspezifische Module.

## Offene Produktentscheidungen

- Zielgruppe, Altersgrenze und geografischer Startmarkt
- Primärer Kern-Use-Case: Creator-Livestreaming, Social Discovery oder Dating-nahe Interaktion
- MVP-Scope für Zuschauer, Creator, Chat, Geschenke und Follows
- Moderationsmodell: Melden, Blockieren, Alters-/Inhaltsprüfung und Eskalationsprozesse
- Monetarisierung und virtuelle Güter
- Datenschutz, Aufbewahrung und regionale Compliance-Anforderungen
- Wahl der Supabase-Datenmodelle und Auth-Flows
- LiveKit-Raum- und Token-Lifecycle
- Hosting-, CI- und Release-Strategie
