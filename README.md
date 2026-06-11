# Dumbo Gang Dashboard

Web estática simple con dos pestañas: **Masto** y **Facu**. Está hecha solo con HTML, CSS y JavaScript vanilla, sin frameworks, sin backend y lista para publicar gratis en GitHub Pages.

## Cómo abrir el proyecto localmente

1. Descargá o cloná este proyecto.
2. Abrí la carpeta del proyecto.
3. Hacé doble clic en `index.html`.

También podés abrirlo con la extensión Live Server de VS Code, pero no es obligatorio.

## Estructura

```text
.
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── masto-bg.jpg
    └── facu-bg.jpg
```

La carpeta `assets` está preparada para guardar imágenes locales. El proyecto funciona aunque todavía no existan las imágenes, pero se va a ver mejor cuando agregues los fondos.

## Cómo cambiar las imágenes de fondo

1. Guardá tus imágenes dentro de la carpeta `assets`.
2. Usá estos nombres si querés que funcionen sin tocar código:

```text
assets/masto-bg.jpg
assets/facu-bg.jpg
```

Si querés usar otros nombres, abrí `script.js` y editá esta parte:

```js
imagenes: {
  masto: "assets/masto-bg.jpg",
  facu: "assets/facu-bg.jpg"
}
```

## Cómo editar la configuración

Abrí `script.js`. Al principio del archivo está la configuración principal:

```js
const configuracion = {
  textos: {
    mastoTitulo: "Folículos restantes para la calvicie total",
    mastoChiste: "Cada refresh es una plegaria al shampoo de ortiga.",
    facuDespierto: "Facu está despierto",
    facuDormido: "Facu está dormido"
  },
  imagenes: {
    masto: "assets/masto-bg.jpg",
    facu: "assets/facu-bg.jpg"
  },
  fechaInicio: "2026-01-01",
  foliculosIniciales: 120000,
  perdidaPorDia: 37
};
```

Podés cambiar:

- `fechaInicio`: fecha desde la que empieza el cálculo de Masto, con formato `AAAA-MM-DD`.
- `foliculosIniciales`: cantidad inicial de folículos.
- `perdidaPorDia`: cantidad de folículos que se pierden por día.
- `textos`: frases que aparecen en pantalla.
- `imagenes`: rutas de las imágenes de fondo.

## Lógica de Facu

La pestaña Facu usa la zona horaria `America/Argentina/Buenos_Aires`.

- De 15:00 a 03:59, Facu está despierto.
- De 04:00 a 14:59, Facu está dormido.
- Si está dormido, se muestra una cuenta regresiva hasta las 15:00 del día actual.

La hora, el estado y la cuenta regresiva se actualizan cada segundo.

## Cómo subirlo a GitHub y publicarlo con GitHub Pages

1. Entrá a [GitHub](https://github.com/) e iniciá sesión.
2. Creá un repositorio nuevo.
3. Subí estos archivos al repositorio:

```text
index.html
style.css
script.js
README.md
assets/
```

4. En el repositorio, entrá a **Settings**.
5. En el menú lateral, entrá a **Pages**.
6. En **Build and deployment**, elegí:

```text
Source: Deploy from a branch
Branch: main
Folder: /root
```

7. Guardá los cambios.
8. Esperá unos minutos. GitHub va a mostrarte la URL pública del sitio.

La URL suele tener este formato:

```text
https://tu-usuario.github.io/nombre-del-repositorio/
```

## Notas

- No hace falta instalar Node.
- No hace falta compilar nada.
- No usa React, Vite ni frameworks.
- Se puede editar con cualquier editor de texto.
