# Bryggerkonkurranse for Android og iOS

Gratis lokal utvikling med Expo Go. Installer Node.js 20.19+ og Expo Go på telefonen. Fra denne mappen:

```sh
npm install
npx expo start
```

Skann QR-koden med Expo Go (Android) eller Kamera (iPhone). Telefon og utviklingsmaskin må være på samme nettverk. For lokal backend endrer du serveradresse på innloggingsskjermen til maskinens LAN-IP og backend-port, for eksempel `http://192.168.1.10:8080`. iOS kan blokkere ukryptert HTTP; bruk HTTPS eller lokal nettverkstilgang etter behov. Standard server er produksjonsmiljøet.

Appen bruker serverens sesjonscookie og CSRF-beskyttelse. Native `fetch` sender cookies med `credentials: include`; backend må tillate mobilens origin/CORS der det kreves. Expo Go er utviklingsverktøyet, og ingen Expo-skybygging er nødvendig.
