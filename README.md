# Golfresan

En applikation för att hitta och boka golfbanor längs en rutt i Skandinavien och Finland.

## Funktioner

- Interaktiv karta med Google Maps
- Sök efter golfbanor
- Bokning av tider (kommande funktion)

## Teknologier

- Next.js med TypeScript
- Tailwind CSS
- Google Maps API
- React Native för mobil (kommande)

## Installation

1. Navigera till web-mappen: `cd web`
2. Installera dependencies: `npm install`
3. Skapa .env.local och lägg till Google Maps API-nyckel
4. Kör utvecklingsservern: `npm run dev`

Öppna [http://localhost:3000](http://localhost:3000) i din webbläsare.

## Google Maps API

För att aktivera kartan och vägbeskrivningar, skapa en .env.local fil i web/ och lägg till:

```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=din_api_nyckel
```

Få en nyckel från [Google Cloud Console](https://console.cloud.google.com/).

### Aktivera APIs

I Google Cloud Console, aktivera följande APIs för din nyckel:
- Maps JavaScript API
- Directions API (för vägbeskrivningar)
- Places API (för adressförslag och platssökning)

## Mobilapp

Navigera till mobile/: `cd mobile`

Installera: `npm install`

För iOS: `npm run ios` (kräver Xcode)

För Android: `npm run android` (kräver Android Studio)

## Bidra

Projektet är under utveckling. För frågor eller bidrag, kontakta utvecklaren.