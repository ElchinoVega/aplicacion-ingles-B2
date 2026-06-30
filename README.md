# EnglishCoach — Expo App

App móvil para aprender inglés nivel B1, construida con Expo Router y React Native.

## Requisitos

- Node.js 18+
- Expo Go en Android (descargar desde Play Store)

## Instalar

```bash
npm install
```

## Correr en desarrollo

```bash
npx expo start
```

## Ver en Android

Escanear el QR con la app **Expo Go**, o presionar `a` para emulador Android.

## Estructura

```
app/           → Pantallas (Expo Router)
src/constants/ → Vocabulario, ejercicios, gramática, colores
src/store/     → Estado global con Zustand + AsyncStorage
src/components/→ Componentes reutilizables
src/hooks/     → Custom hooks (timer)
```

## Características

- 5 tabs: Sesión de Hoy, Vocabulario (flip cards), Gramática, Speaking (chat), Progreso
- Sistema de XP y racha diaria persistidos con AsyncStorage
- Ejercicios de múltiple opción, completar blancos y expresión libre
- Timer de 20 minutos por sesión
- Animaciones con React Native Animated API
