# maxgfgdfg.github.io

Personal portfolio site for Elliot Alderson (`@maxgfgdfg`), built with React 19, TypeScript, and Vite. Live at [maxgfgdfg.github.io](https://maxgfgdfg.github.io).

[Русский](#русский)

## What is inside

- Dark editorial layout built with custom CSS variables and zero UI framework dependencies.
- Bilingual English and Russian interface with `localStorage` persistence.
- Command palette (`Ctrl+K` / `Cmd+K`) to jump to sections, open repositories, switch languages, or copy URLs.
- Interactive architecture overview for `nexus-ops`, `hype-lab`, and this site.
- Reduced-motion support (`prefers-reduced-motion: reduce`) and keyboard navigation across dialogs and filters.
- Automated deployment to GitHub Pages via `.github/workflows/deploy.yml`.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

To typecheck and produce a production build in `dist/`:

```bash
npm run build
```

You can inspect the production build locally with `npm run preview`.

## Project structure

```text
.github/workflows/deploy.yml   GitHub Pages build and deploy pipeline
src/
  data/content.ts              English and Russian copy, projects, stack, principles
  components/                  Header, Hero, SelectedWork, ProjectDialog, CommandPalette
  hooks/                       Locale storage and one-shot scroll reveal hooks
  styles/                      Color, layout, and motion tokens plus component CSS
```

## License

MIT. See [LICENSE](./LICENSE).

---

## Русский

Персональный сайт-портфолио Elliot Alderson (`@maxgfgdfg`), собранный на React 19, TypeScript и Vite. Сайт доступен на [maxgfgdfg.github.io](https://maxgfgdfg.github.io).

## Что внутри

- Тёмная вёрстка на своих CSS-переменных без тяжёлых UI-фреймворков.
- Переключение между английским и русским языками с сохранением выбора в `localStorage`.
- Командная палитра (`Ctrl+K` / `Cmd+K`) для перехода по разделам, открытия репозиториев, смены языка и копирования ссылок.
- Интерактивный разбор архитектуры для `nexus-ops`, `hype-lab` и самого портфолио.
- Поддержка `prefers-reduced-motion: reduce` и полная навигация с клавиатуры в диалогах и фильтрах.
- Автоматическая сборка и публикация в GitHub Pages через `.github/workflows/deploy.yml`.

## Локальный запуск

Понадобится Node.js 20 или новее.

```bash
npm install
npm run dev
```

Проверка типов и продакшн-сборка в папку `dist/`:

```bash
npm run build
```

Локальный просмотр готовой сборки запускается командой `npm run preview`.

## Структура проекта

```text
.github/workflows/deploy.yml   Сборка и деплой на GitHub Pages
src/
  data/content.ts              Тексты EN/RU, проекты, стек и принципы работы
  components/                  Header, Hero, SelectedWork, ProjectDialog, CommandPalette
  hooks/                       Хранение языка и появление блоков при прокрутке
  styles/                      Токены цветов, отступов, анимаций и стили
```

## Лицензия

MIT. Подробности в файле [LICENSE](./LICENSE).
