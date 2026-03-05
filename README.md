# FRONT - Tienda móvil (React Native CLI)

Aplicación de tienda móvil con flujo directo de compra:

- Inicio (4 productos)
- Detalle del producto
- Checkout con cupón `DESCUENTO5`
- Registro
- Login
- Pedido confirmado

## Estructura del proyecto

```
FRONT/
	src/
		components/
		screens/
		navigation/
		services/
		context/
```

## Requisitos

- Node.js compatible con React Native 0.84+
- Android Studio (SDK + emulador) para Android
- Xcode + CocoaPods para iOS (macOS)

## Instalación

```bash
npm install
```

## Ejecución

1. Iniciar Metro:

```bash
npm start
```

2. Ejecutar app:

Android:

```bash
npm run android
```

iOS:

```bash
bundle install
bundle exec pod install
npm run ios
```

> iOS solo funciona en macOS (requiere Xcode). En Windows no es posible ejecutar `npm run ios`.

## Variables de entorno necesarias

- No hay variables obligatorias para correr en modo mock local.
- Si quieres conectar backend real, define `API_BASE_URL` en `src/services/api.ts`.

## Troubleshooting

- Error Metro `The argument 'format' must be one of ... Received ['bold', 'inverse']`:
	- Suele ser incompatibilidad de Node con React Native 0.84.
	- Usa Node `>=20.19.4` (recomendado Node 22 LTS).
	- Mientras tanto, arranca Metro con `npm start` (ya usa `--no-interactive`) o `npm run start:reset`.

- Error `xcodebuild no se reconoce` en Windows:
	- Es esperado. `run-ios` requiere macOS + Xcode.
	- En Windows usa `npm run android`.

## Dependencias utilizadas

- `react-native`
- `@react-navigation/native`
- `@react-navigation/native-stack`
- `react-native-gesture-handler`
- `react-native-screens`
- `react-native-safe-area-context`
- `@react-native-async-storage/async-storage`
- `axios`

## Notas funcionales

- La autenticación se persiste con token en `AsyncStorage`.
- El cupón `DESCUENTO5` aplica descuento fijo de 5.
- El pedido se crea de forma simulada si no hay backend conectado.
