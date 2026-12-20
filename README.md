# Gestión de Residuos (GRS) — miGestión

Aplicación web para la gestión de rutas de recolección de basura en la provincia de Orellana (Ecuador). Permite consultar horarios de recolección por zona, visualizar y planificar rutas sobre un mapa, y predecir el nivel de llenado de los basureros. Es una SPA de React (Create React App) que se comunica con un backend de Google Cloud Functions y se publica mediante Firebase Hosting.

## Inicio rápido

Requisitos: Node.js con npm y conexión a internet (el mapa y el backend son servicios remotos).

```bash
git clone https://github.com/Ca31Noah/gestion_basura.git
cd gestion_basura
npm install
npm start
```

La aplicación queda disponible en [http://localhost:3000](http://localhost:3000) (puerto por defecto de `react-scripts`).

## Arquitectura

La aplicación es un frontend de una sola página. No incluye backend propio: consume funciones serverless desplegadas en Google Cloud Functions y el SDK de Google Maps.

```text
Navegador
└─ src/index.js
   └─ ThemeProvider (MUI, src/theme.js)
      └─ App.js (BrowserRouter)
         ├─ Navbar (compartido, responsive con Drawer)
         └─ Routes (react-router-dom v6)
            ├─ HomePage          → presentación
            ├─ ServiciosPage     → horarios.js (datos estáticos)
            ├─ RoutesPage        → Google Maps JS API
            │                       └─ axios → Cloud Functions /predict
            ├─ LoginPage         → axios → Cloud Functions /app/api/login
            ├─ RegisterPage      → axios → Cloud Functions /app/api/register
            └─ AdminPage         → panel con cierre de sesión
```

Capas y responsabilidades:

| Capa | Implementación |
| --- | --- |
| Entrada | `src/index.js`: monta React, aplica el tema de Material UI y registra el service worker. |
| Enrutamiento | `src/App.js` con `BrowserRouter`, `Routes` y `Route` de `react-router-dom`. |
| Interfaz | Componentes de `@mui/material` y `@mui/icons-material`; estilos con `styled()` de MUI y CSS global mínimo (`src/index.css`). |
| Datos locales | `src/pages/horarios.js` (zonas y horarios) y el arreglo `garbageBinLocations` dentro de `src/pages/RoutesPage.js` (40 basureros de ejemplo). |
| Servicios externos | `axios` para las Cloud Functions; `@react-google-maps/api` para mapa, buscador de lugares y cálculo de direcciones. |
| Despliegue | Firebase Hosting configura la carpeta `build` como sitio público (`firebase.json`, `.firebaserc`). |

Flujo de datos: cada página mantiene su propio estado con `useState`. Las búsquedas de horarios filtran el arreglo estático en memoria. En la página de rutas, el usuario agrega basureros con nivel de llenado, hora y día; los datos se envían al endpoint de predicción cuando se solicita, y la ruta se calcula en el cliente con `DirectionsService` de Google Maps. No hay gestor de estado global ni persistencia: al recargar la página se pierden los datos agregados.

## Stack y versiones declaradas

Versiones según `package.json` (rangos semver declarados, no necesariamente las resueltas en `package-lock.json`).

| Dependencia | Versión declarada | Uso |
| --- | --- | --- |
| `react` / `react-dom` | `^18.3.1` | Interfaz |
| `react-router-dom` | `^6.25.1` | Rutas del lado del cliente |
| `@mui/material` / `@mui/icons-material` | `^5.16.4` | Componentes e iconos |
| `@emotion/react` / `@emotion/styled` | `^11.13.0` | Motor de estilos de MUI |
| `@react-google-maps/api` | `^2.19.3` | Mapa, `StandaloneSearchBox`, `DirectionsRenderer` |
| `axios` | `^1.7.2` | Peticiones HTTP al backend |
| `firebase` | `^10.12.4` | Dependencia instalada (ver limitaciones) |
| `cors` | `^2.8.5` | Dependencia instalada (ver limitaciones) |
| `react-scripts` | `5.0.1` | Toolchain de Create React App |
| `web-vitals` | `^2.1.4` | Métricas de rendimiento (archivo no importado) |
| `@testing-library/*` | `jest-dom ^5.17.0`, `react ^13.4.0`, `user-event ^13.5.0` | Pruebas |
| `@babel/plugin-proposal-private-property-in-object` | `^7.21.11` | Dependencia de desarrollo requerida por CRA |

## Estructura del proyecto

```text
gestion_basura/
├── public/
│   ├── index.html              # Plantilla HTML; título "miGestion"
│   ├── manifest.json           # Metadatos PWA ("Gestión de Residuos")
│   ├── service-worker.js       # Service worker propio (caché)
│   ├── planeta.ico/.png, logo192.png, logo512.png, favicon.ico
│   └── robots.txt
├── src/
│   ├── components/
│   │   └── Navbar.js           # Barra superior + menú lateral responsive
│   ├── images/                # 3r.png, camion.png, planeta.png
│   ├── pages/
│   │   ├── HomePage.js        # Portada
│   │   ├── ServiciosPage.js   # Buscador de horarios por zona
│   │   ├── horarios.js        # Datos estáticos: 6 zonas, 3 barrios por zona
│   │   ├── RoutesPage.js      # Mapa, basureros, ruta y predicción
│   │   ├── LoginPage.js       # Inicio de sesión
│   │   ├── RegisterPage.js    # Registro de usuario
│   │   └── AdminPage.js       # Panel de administración
│   ├── App.js                 # Enrutamiento principal
│   ├── App.css                # Estilos heredados de CRA (no importados)
│   ├── App.test.js            # Prueba por defecto de CRA
│   ├── index.js               # Punto de entrada
│   ├── index.css              # Estilos globales
│   ├── logo.svg               # Logo de CRA (no usado)
│   ├── reportWebVitals.js      # Métricas de CRA (no importado)
│   ├── serviceWorkerRegistration.js
│   ├── setupTests.js
│   └── theme.js               # Tema MUI (verde #008F39, naranja #ff5722)
├── firebase.json              # Hosting: publica "build"
├── .firebaserc                # Proyecto Firebase por defecto: migestion-424002
├── package.json
├── package-lock.json
├── LICENSE                    # MIT
└── README.md
```

## Rutas de la aplicación

| Ruta | Componente | Descripción |
| --- | --- | --- |
| `/` | `HomePage` | Portada "Gestión de Residuos GRS" con imágenes del planeta y de las 3R. |
| `/servicio` | `ServiciosPage` | Horarios de recolección por zona (diurno y nocturno), con búsqueda por texto. |
| `/routes` | `RoutesPage` | Mapa de Orellana, basureros, cálculo de ruta y predicción. |
| `/login` | `LoginPage` | Formulario de acceso contra el backend. |
| `/registro` | `RegisterPage` | Formulario de registro contra el backend. |
| `/admin` | `AdminPage` | Panel de administración con botón de cierre de sesión. |

## Backend y servicios externos

El código del backend no está en este repositorio. Los clientes HTTP apuntan a estas URLs:

| Método | Endpoint | Archivo | Cuerpo enviado |
| --- | --- | --- | --- |
| `POST` | `https://us-central1-migestion-424002.cloudfunctions.net/app/api/login` | `src/pages/LoginPage.js` | `{ username, password }` |
| `POST` | `https://us-central1-migestion-424002.cloudfunctions.net/app/api/register` | `src/pages/RegisterPage.js` | `{ username, email, password, confirmPassword }` |
| `POST` | `https://us-central1-migestion-424002.cloudfunctions.net/predict` | `src/pages/RoutesPage.js` | `{ hora, dia, latitud, longitud }` |

El endpoint `/predict` devuelve un objeto con las claves `nivel_basura` y `dia_predicho`, que se muestran en campos de solo lectura. El proyecto de Firebase/Functions es `migestion-424002`.

El mapa usa la API JavaScript de Google Maps con la biblioteca `places`. La clave se lee de la variable de entorno `REACT_APP_GOOGLE_MAPS_API_KEY` en `LoadScript` dentro de `src/pages/RoutesPage.js`.

## Configuración

- **Variables de entorno:** el código usa `REACT_APP_GOOGLE_MAPS_API_KEY` (además de `NODE_ENV` y `PUBLIC_URL` de Create React App). Copia `.env.example` a `.env.local` y define la clave ahí; `.gitignore` excluye `.env*.local`, así que no se versiona.
- **Google Maps:** la clave se configura en `.env.local` (`REACT_APP_GOOGLE_MAPS_API_KEY`) y se lee en `src/pages/RoutesPage.js`. Debe tener habilitadas las APIs de Maps JavaScript y Places, y conviene restringirla por dominio (HTTP referrers) en Google Cloud Console.
- **Backend:** las URLs de Cloud Functions están escritas en el código. Para apuntar a otro backend se editan en `LoginPage.js`, `RegisterPage.js` y `RoutesPage.js`.

## Scripts disponibles

| Comando | Acción |
| --- | --- |
| `npm start` | Servidor de desarrollo en [http://localhost:3000](http://localhost:3000), con recarga automática. |
| `npm test` | Ejecuta el test runner de Create React App (Jest) en modo interactivo. |
| `npm run build` | Genera la versión de producción en `build/`. |
| `npm run eject` | Expone la configuración de webpack, Babel y ESLint. Es irreversible. |

## Build y despliegue

```bash
npm run build
firebase deploy
```

- `npm run build` genera los archivos estáticos en `build/`.
- `firebase.json` publica la carpeta `build` mediante Firebase Hosting, y `.firebaserc` fija el proyecto `migestion-424002` como destino por defecto.
- `firebase` (CLI de Firebase, paquete `firebase-tools`) no está declarado en `package.json`, por lo que debe estar instalado y autenticado en el entorno de despliegue.

## Funcionalidades

- **Portada** con identidad visual del proyecto y enlaces de navegación.
- **Horarios de recolección**: filtro por zona sobre datos estáticos de 6 zonas, cada una con 3 barrios y horarios diurnos/nocturnos.
- **Mapa de rutas**:
  - Mapa centrado en Orellana (`-0.4667, -76.9871`) con 40 basureros de ejemplo.
  - Buscador de lugares con autocompletado (Google Places).
  - Alta manual de basureros con hora, día, latitud, longitud y nivel de llenado (1–100 %).
  - Cálculo de ruta en vehículo desde un origen fijo, incluyendo solo basureros con nivel ≥ 50 %, ordenados por nivel y con optimización de paradas (`optimizeWaypoints`).
  - Distancia total del recorrido en kilómetros.
  - Predicción del nivel de basura y del día mediante el endpoint `/predict`.
- **Autenticación**: formularios de inicio de sesión y registro conectados al backend.
- **Panel de administración** con cierre de sesión.
- **PWA básica**: `manifest.json` y registro de service worker en producción.

## Limitaciones conocidas

- **Clave de Google Maps en el bundle del cliente**: aunque ya no está versionada (se lee de `REACT_APP_GOOGLE_MAPS_API_KEY`), cualquier clave incluida en el bundle del cliente es visible públicamente; la clave antigua quedó en el historial de git. Conviene rotarla y restringirla por dominio en Google Cloud Console.
- **Sin persistencia ni sesión real**: los basureros agregados viven solo en el estado de React. `LoginPage` no guarda ningún token; `AdminPage` solo elimina la clave `token` de `localStorage`. No hay rutas protegidas ni control de acceso.
- **Patrón de React desactualizado**: `src/index.js` usa `ReactDOM.render`, API deprecada en React 18.
- **Prueba por defecto obsoleta**: `src/App.test.js` busca el texto "learn react", que ya no existe en la aplicación; se espera que falle (no se ejecutó en esta revisión).
- **Service worker frágil**: `public/service-worker.js` precarga rutas típicas de CRA (por ejemplo `/static/js/bundle.js`) que pueden no existir en el build actual; si falta un recurso, la instalación del service worker falla. Además usa una estrategia de caché primero, que puede servir versiones antiguas.
- **Dependencias y archivos sin uso**: `firebase` y `cors` están declarados pero no se importan en `src/`; `reportWebVitals.js`, `App.css` y `logo.svg` son restos de Create React App.
- **Datos de ejemplo**: coordenadas, basureros y horarios son datos fijos de Orellana, no provienen de una fuente en tiempo real.
- **Backend externo**: el servidor de Cloud Functions no forma parte de este repositorio y su contrato solo puede inferirse de las llamadas del cliente.

## Licencia

MIT. Consulta [LICENSE](LICENSE).
