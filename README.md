# Pixel Mascota

App de una sola pantalla (React Native + Expo) donde cuidas a una mascota
virtual llamada Pixel. Hecha con Context API: **ningún componente recibe
props**, todos leen/escriben el estado a través del hook `useMascota()`.

## Estructura del proyecto

```
pixel-mascota/
├── App.js
├── context/
│   └── MascotaContext.js   ← todo el estado y la lógica viven acá
├── components/
│   ├── Cabecera.js
│   ├── ModoNoche.js
│   ├── Indicadores.js
│   ├── PanelAcciones.js
│   └── Bitacora.js
├── package.json
├── app.json
└── babel.config.js
```

## Requisitos previos

1. Tener **Node.js** instalado (v18 o superior). Verificalo con:
   ```
   node -v
   ```
2. Tener un celular con la app **Expo Go** instalada (Android/iOS), o un
   emulador de Android/iOS configurado en tu computadora.

## Pasos para correrla localmente

1. **Descomprimí** el archivo `pixel-mascota.zip` en la carpeta que quieras.

2. Abrí una terminal dentro de la carpeta del proyecto:
   ```
   cd pixel-mascota
   ```

3. **Instalá las dependencias** (esto descarga React, React Native y Expo):
   ```
   npm install
   ```

4. **Arrancá el proyecto**:
   ```
   npx expo start
   ```

5. Se va a abrir una pestaña en el navegador con un código QR:
   - **Desde el celular**: abrí la app *Expo Go* y escaneá el código QR
     (en Android, desde la propia app; en iOS, desde la cámara).
   - **Desde un emulador de Android**: con la terminal de Expo abierta,
     apretá la tecla `a`.
   - **Desde un simulador de iOS** (solo Mac): apretá la tecla `i`.
   - **Desde el navegador** (versión web, opcional): apretá la tecla `w`.

6. ¡Listo! Ya podés tocar los botones **Alimentar**, **Jugar**, **Descansar**
   y **Reiniciar**, prender el **Modo noche**, y ver cómo cambian los
   indicadores y la bitácora de Pixel.

## Notas

- Los indicadores **no bajan solos con el tiempo**: solo cambian cuando
  tocás un botón.
- El botón **Jugar** se deshabilita automáticamente si la energía de Pixel
  es menor a 15.
- Si algo falla al instalar dependencias, probá borrando `node_modules` y
  el archivo `package-lock.json` (si se generó) y corriendo `npm install`
  de nuevo.
