# tennis-vue

This template should help get you started developing with Vue 3 in Vite.
## Technológie

- Vue 3 (Composition API, `<script setup>`)
- Vue Router (hash history kvôli GitHub Pages)
- Pinia (state management)
- Bootstrap 5 (téma Bootswatch Cerulean)
- localStorage (správy z kontaktu a tmavý režim)

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Admin – správy od používateľov

Používateľ na stránke **Kontakt** vidí iba formulár. Po odoslaní dostane potvrdenie a správa sa uloží do Pinia store a do localStorage.

Odoslané správy vidí len admin. Stačí k adrese kontaktu pridať `?user=1`:

- používateľ: https://michalkopaj.github.io/Frontendove-Technologie/#/kontakt
- admin: https://michalkopaj.github.io/Frontendove-Technologie/#/kontakt?user=1

V admin pohľade je zoznam všetkých správ, ich počet a tlačidlo na vymazanie.

> Ide o simuláciu admina (projekt nemá backend ani prihlasovanie). Správy sú uložené v localStorage, takže admin vidí len správy odoslané z rovnakého prehliadača.


## Spustenie projektu

```sh
npm install
npm run dev
```

Build pre produkciu:

```sh
npm run build
```

## Autor

Michal Kopaj
