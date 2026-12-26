export type Locale = 'en' | 'ru';

export type ProjectCategory = 'all' | 'fullstack' | 'frontend' | 'experiments';

export interface LocalizedText {
  en: string;
  ru: string;
}

export interface ArchLayer {
  id: string;
  label: string;
  path: string;
  summary: LocalizedText;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  repoUrl: string;
  liveUrl?: string;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
  kindLabel: LocalizedText;
  summary: LocalizedText;
  architectureNotes: LocalizedText;
  highlights: {
    en: string[];
    ru: string[];
  };
  stack: string[];
  archLayers?: ArchLayer[];
  pipelineSteps?: string[];
}

export interface StackGroup {
  id: string;
  title: LocalizedText;
  note: LocalizedText;
  items: string[];
}

export interface PrincipleItem {
  index: string;
  title: LocalizedText;
  body: LocalizedText;
}

export const PROFILE = {
  name: 'Elliot Alderson',
  handle: '@maxgfgdfg',
  githubUrl: 'https://github.com/maxgfgdfg',
  portfolioUrl: 'https://maxgfgdfg.github.io',
  repoUrl: 'https://github.com/maxgfgdfg/maxgfgdfg.github.io',
  copyrightYear: '2026',
} as const;

export const UI_COPY = {
  skipToContent: { en: 'Skip to content', ru: 'Перейти к содержимому' },
  nav: {
    work: { en: 'Work', ru: 'Проекты' },
    stack: { en: 'Stack', ru: 'Стек' },
    principles: { en: 'How I build', ru: 'Подход' },
    commands: { en: 'Commands', ru: 'Команды' },
  },
  hero: {
    status: { en: 'Available for fullstack work', ru: 'Открыт к fullstack-задачам' },
    coords: { en: '@maxgfgdfg · Fullstack Developer', ru: '@maxgfgdfg · Fullstack-разработчик' },
    lead: {
      en: 'I build web apps from database schema and REST or SSE APIs through to fast, accessible interfaces.',
      ru: 'Пишу веб-приложения от схемы базы и REST/SSE API до быстрых и доступных интерфейсов.',
    },
    ctaProjects: { en: 'View projects', ru: 'Смотреть проекты' },
    ctaGithub: { en: 'GitHub', ru: 'GitHub' },
    ctaPalette: { en: 'Commands', ru: 'Команды' },
    datum: {
      handle: { en: 'Handle', ru: 'Аккаунт' },
      focus: { en: 'Focus', ru: 'Профиль' },
      focusVal: { en: 'APIs, Realtime UI, Infra', ru: 'API, realtime UI, инфра' },
      core: { en: 'Core', ru: 'База' },
      coreVal: 'TypeScript · React 19 · Node.js · Rust',
      deploy: { en: 'Hosting', ru: 'Хостинг' },
      deployVal: 'GitHub Pages · Actions',
    },
    copyHandle: { en: 'Copy GitHub', ru: 'Скопировать' },
    copied: { en: 'Copied', ru: 'Скопировано' },
  },
  work: {
    title: { en: 'Selected work', ru: 'Избранные проекты' },
    filters: {
      all: { en: 'All', ru: 'Все' },
      fullstack: { en: 'Fullstack', ru: 'Fullstack' },
      frontend: { en: 'Frontend', ru: 'Frontend' },
      experiments: { en: 'Experiments', ru: 'Эксперименты' },
    },
    inspect: { en: 'Architecture', ru: 'Архитектура' },
    source: { en: 'Repository', ru: 'Репозиторий' },
    liveSite: { en: 'Live site', ru: 'Сайт' },
    archHeader: { en: 'Monorepo signal path', ru: 'Схема монорепозитория' },
    archHint: { en: 'Select a node', ru: 'Выберите слой' },
    dialogHighlights: { en: 'Design decisions', ru: 'Решения' },
    dialogStack: { en: 'Stack', ru: 'Стек' },
    dialogArch: { en: 'Architecture overview', ru: 'Обзор архитектуры' },
    copyRepoUrl: { en: 'Copy repo URL', ru: 'Копировать URL' },
    close: { en: 'Close', ru: 'Закрыть' },
  },
  stack: {
    title: { en: 'Engineering stack', ru: 'Инженерный стек' },
  },
  principles: {
    title: { en: 'How I build', ru: 'Как я пишу код' },
    note: {
      en: 'Defaults I follow when taking a service from schema to deploy.',
      ru: 'Правила, которых придерживаюсь от схемы данных до деплоя.',
    },
  },
  footer: {
    builtWith: {
      en: 'Built with React 19, TypeScript, and Vite.',
      ru: 'Собрано на React 19, TypeScript и Vite.',
    },
    source: { en: 'Source', ru: 'Исходный код' },
    backToTop: { en: 'Top', ru: 'Наверх' },
  },
  palette: {
    placeholder: {
      en: 'Search sections, projects, or actions...',
      ru: 'Поиск разделов, проектов и действий...',
    },
    empty: { en: 'No matching commands.', ru: 'Подходящих команд нет.' },
    groups: {
      nav: { en: 'Navigation', ru: 'Навигация' },
      projects: { en: 'Projects', ru: 'Проекты' },
      actions: { en: 'Actions', ru: 'Действия' },
    },
    items: {
      top: { en: 'Go to top', ru: 'В начало страницы' },
      work: { en: 'Jump to Selected work', ru: 'Перейти к проектам' },
      stack: { en: 'Jump to Engineering stack', ru: 'Перейти к стеку' },
      principles: { en: 'Jump to How I build', ru: 'Перейти к принципам' },
      inspectNexus: { en: 'Inspect nexus-ops architecture', ru: 'Открыть архитектуру nexus-ops' },
      switchLang: { en: 'Switch language to Russian', ru: 'Переключить язык на English' },
      copyGithub: { en: 'Copy GitHub profile URL', ru: 'Скопировать ссылку на GitHub' },
      copySite: { en: 'Copy portfolio URL', ru: 'Скопировать ссылку на портфолио' },
    },
    hints: {
      navigate: { en: 'navigate', ru: 'выбор' },
      run: { en: 'run', ru: 'выполнить' },
      close: { en: 'close', ru: 'закрыть' },
    },
    ariaLabel: { en: 'Command palette', ru: 'Палитра команд' },
  },
  toasts: {
    copiedGithub: { en: 'Copied GitHub URL', ru: 'Ссылка на GitHub скопирована' },
    copiedSite: { en: 'Copied portfolio URL', ru: 'Ссылка на сайт скопирована' },
    copiedRepo: { en: 'Copied repository URL', ru: 'Ссылка на репозиторий скопирована' },
    switchedEn: { en: 'Language set to English', ru: 'Язык: English' },
    switchedRu: { en: 'Язык переключён на русский', ru: 'Язык: Русский' },
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nexus-ops',
    index: '01',
    name: 'nexus-ops',
    repoUrl: 'https://github.com/maxgfgdfg/nexus-ops',
    category: 'fullstack',
    featured: true,
    kindLabel: { en: 'Monorepo', ru: 'Монорепозиторий' },
    summary: {
      en: 'Realtime service and incident operations platform with a typed Node.js API, Server-Sent Events stream, React 19 dashboard, and Docker Compose setup.',
      ru: 'Платформа мониторинга сервисов и инцидентов: типизированный API на Node.js, поток Server-Sent Events, дашборд на React 19 и запуск в Docker Compose.',
    },
    architectureNotes: {
      en: 'Three workspaces share one TypeScript contract. HTTP health probes run with AbortController timeouts, live updates push over native SSE, and the React dashboard switches to Local Demo Mode if the API is unreachable.',
      ru: 'Три пакета в монорепозитории делят один TypeScript-контракт. HTTP-проверки ограничены таймаутами AbortController, обновления идут через нативный SSE, а без запущенного API дашборд работает в локальном демо-режиме.',
    },
    highlights: {
      en: [
        'Shared domain types in packages/shared across API and UI',
        'Native node:http REST API with /api/stream SSE channel',
        'HTTP latency probes using AbortController timeouts',
        'Local Demo Mode fallback when the backend is offline',
      ],
      ru: [
        'Общие типы в packages/shared для сервера и интерфейса',
        'REST API на node:http с каналом /api/stream на SSE',
        'Замеры задержки HTTP с таймаутами AbortController',
        'Локальный демо-режим, если бэкенд не запущен',
      ],
    },
    stack: ['TypeScript', 'Node.js', 'React 19', 'SSE', 'Docker', 'node:test'],
    archLayers: [
      {
        id: 'web',
        label: 'apps/web',
        path: 'apps/web/',
        summary: {
          en: 'React 19 and Vite operations console subscribing to EventSource updates, inline SVG latency sparklines, status filters, and EN/RU switcher.',
          ru: 'Консоль на React 19 и Vite с подпиской на EventSource, SVG-графиками задержки, фильтрами статусов и переключателем EN/RU.',
        },
      },
      {
        id: 'api',
        label: 'apps/api',
        path: 'apps/api/',
        summary: {
          en: 'Dependency-free node:http server with health checks, service CRUD, probes, incident state transitions, and the /api/stream SSE endpoint.',
          ru: 'Сервер на node:http без лишних зависимостей: health, CRUD сервисов, проверки, инциденты и поток /api/stream.',
        },
      },
      {
        id: 'shared',
        label: 'packages/shared',
        path: 'packages/shared/',
        summary: {
          en: 'Single source for Service, LatencySample, Incident, OpsSnapshot, and StreamEvent types imported by both apps.',
          ru: 'Единый источник типов Service, LatencySample, Incident, OpsSnapshot и StreamEvent для обоих приложений.',
        },
      },
      {
        id: 'infra',
        label: 'docker + ci',
        path: 'docker-compose.yml',
        summary: {
          en: 'Docker Compose container setup and GitHub Actions running node:test integration tests plus Vite production builds on push.',
          ru: 'Контейнеры в Docker Compose и GitHub Actions с тестами node:test и сборкой Vite на каждый пуш.',
        },
      },
    ],
  },
  {
    id: 'holdem-hud',
    index: '02',
    name: 'holdem-hud',
    repoUrl: 'https://github.com/maxgfgdfg/holdem-hud',
    category: 'fullstack',
    kindLabel: { en: 'Desktop HUD', ru: 'Оверлей HUD' },
    summary: {
      en: 'Standalone Texas Hold’em overlay calculator built in Rust and egui with Monte Carlo equity, outs tracking, beginner advice, and RU/EN UI.',
      ru: 'Автономный оверлей-калькулятор для техасского холдема на Rust и egui: эквити Monte Carlo, ауты, режим новичка и интерфейс RU/EN.',
    },
    architectureNotes: {
      en: 'Manual input only, with zero game-memory reading or screen capture. Uses an exact bitmask 5-of-7 evaluator, XorShift64 Monte Carlo simulations, and a frameless always-on-top eframe window.',
      ru: 'Только ручной ввод, без чтения памяти и захвата экрана. Точный битовый оценщик 5 из 7 карт, симулятор Monte Carlo на XorShift64 и прозрачное окно поверх всех окон на eframe.',
    },
    highlights: {
      en: [
        'Exact 5-of-7 hand evaluator tested against brute-force combos',
        '20,000-iteration Monte Carlo equity vs 1 to 8 opponents',
        'Beginner Mode plain-language advice and 10-hand cheat sheet',
        'Fast keyboard input (As10h / AsTh), bet presets, and hand history',
      ],
      ru: [
        'Точный оценщик 5 из 7 карт, сверенный с полным перебором',
        'Monte Carlo симуляция на 20 000 раздач против 1–8 соперников',
        'Режим новичка с понятными советами и шпаргалкой комбинаций',
        'Быстрый ввод (As10h / AsTh), пресеты банка и история раздач',
      ],
    },
    stack: ['Rust', 'egui / eframe', 'Monte Carlo', 'Windows HUD'],
  },
  {
    id: 'maxgfgdfg-site',
    index: '03',
    name: 'maxgfgdfg.github.io',
    repoUrl: 'https://github.com/maxgfgdfg/maxgfgdfg.github.io',
    liveUrl: 'https://maxgfgdfg.github.io',
    category: 'frontend',
    kindLabel: { en: 'Portfolio', ru: 'Портфолио' },
    summary: {
      en: 'This portfolio built with React 19, TypeScript, Vite, OKLCH dark surface tokens, and a GitHub Pages deployment workflow.',
      ru: 'Этот сайт на React 19, TypeScript и Vite с OKLCH-палитрой тёмных поверхностей и автодеплоем в GitHub Pages.',
    },
    architectureNotes: {
      en: 'Written with custom CSS variables instead of a UI kit. All transitions target transform, opacity, or clip-path with a full reduced-motion fallback. Language persists in localStorage and Actions deploys ./dist from main.',
      ru: 'Написан на своих CSS-переменных без UI-кита. Все переходы работают по transform, opacity или clip-path с поддержкой prefers-reduced-motion. Язык сохраняется в localStorage, а GitHub Actions публикует ./dist из main.',
    },
    highlights: {
      en: [
        'Bilingual EN/RU state stored in localStorage',
        'Keyboard-first Ctrl+K / Cmd+K command palette with exit transitions',
        'Compositor-only motion and reduced-motion still cut',
        'GitHub Actions workflow deploying ./dist to Pages',
      ],
      ru: [
        'Переключатель EN/RU с сохранением в localStorage',
        'Палитра команд Ctrl+K / Cmd+K с плавным закрытием',
        'Композитные анимации и режим prefers-reduced-motion',
        'Публикация ./dist в GitHub Pages через Actions',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Vite', 'OKLCH CSS', 'GitHub Pages'],
    pipelineSteps: ['push:main', 'tsc --noEmit', 'vite build', 'pages:live'],
  },
  {
    id: 'hype-lab',
    index: '04',
    name: 'hype-lab',
    repoUrl: 'https://github.com/maxgfgdfg/hype-lab',
    category: 'experiments',
    kindLabel: { en: 'Sandbox', ru: 'Песочница' },
    summary: {
      en: 'Experimental playground for quick ideas, standalone JavaScript scripts, and early prototypes before moving code into dedicated repos.',
      ru: 'Песочница для идей, отдельных JavaScript-скриптов и ранних прототипов до переноса в отдельные репозитории.',
    },
    architectureNotes: {
      en: 'Kept small so testing an API behavior or browser trick takes minutes rather than setting up a full project template. Useful pieces graduate to their own repos with tests.',
      ru: 'Репозиторий намеренно оставлен лёгким, чтобы проверять поведение API или браузера без лишней обвязки. Удачные решения переезжают в отдельные репозитории с тестами.',
    },
    highlights: {
      en: [
        'Isolated scratch space for JavaScript experiments',
        'Minimal config for testing browser and runtime behavior',
        'Incubator before promoting scripts into tested repositories',
      ],
      ru: [
        'Изолированное место для экспериментов на JavaScript',
        'Минимум настроек для проверки API и браузера',
        'Полигон перед переносом кода в отдельные репозитории',
      ],
    },
    stack: ['JavaScript', 'Scripts', 'Prototypes'],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'frontend',
    title: { en: 'Frontend', ru: 'Frontend' },
    note: {
      en: 'Typed UI components, keyboard access, predictable state.',
      ru: 'Типизированные компоненты, клавиатурная доступность, понятный стейт.',
    },
    items: ['TypeScript', 'JavaScript', 'React 19', 'Next.js', 'Tailwind CSS', 'HTML / CSS'],
  },
  {
    id: 'backend',
    title: { en: 'Backend', ru: 'Backend' },
    note: {
      en: 'Explicit REST contracts, SSE streams, boundary validation.',
      ru: 'Явные REST-контракты, потоки SSE и валидация на границах.',
    },
    items: ['Node.js', 'Express', 'Fastify', 'REST APIs', 'SSE', 'Python', 'Rust'],
  },
  {
    id: 'infra',
    title: { en: 'Data & Infra', ru: 'Данные и инфра' },
    note: {
      en: 'Lean SQL queries, containers, Linux targets.',
      ru: 'Короткие запросы, контейнеры и понятное окружение на Linux.',
    },
    items: ['PostgreSQL', 'Redis', 'Docker', 'Linux'],
  },
  {
    id: 'tooling',
    title: { en: 'Tooling', ru: 'Инструменты' },
    note: {
      en: 'Fast builds, strict typechecks, automated releases.',
      ru: 'Быстрые сборки, строгий TypeScript и автодеплой.',
    },
    items: ['Git', 'GitHub Actions', 'Vite', 'node:test'],
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    index: '01',
    title: {
      en: 'One type contract across the wire',
      ru: 'Один контракт типов между API и UI',
    },
    body: {
      en: 'Backend handlers and frontend views import the same domain interfaces so mismatched payloads break at typecheck, not in a browser tab.',
      ru: 'Обработчики бэкенда и компоненты фронтенда импортируют общие интерфейсы, чтобы расхождения ловились при проверке типов, а не в браузере.',
    },
  },
  {
    index: '02',
    title: {
      en: 'Honest states and safe fallbacks',
      ru: 'Честные состояния и безопасный откат',
    },
    body: {
      en: 'Time out external probes explicitly, report real errors plainly, and keep local demo paths ready when visitors open a UI without a backend.',
      ru: 'Явные таймауты для внешних запросов, понятные ошибки и локальный демо-режим там, где интерфейс открывают без запущенного сервера.',
    },
  },
  {
    index: '03',
    title: {
      en: 'Platform APIs before extra packages',
      ru: 'Возможности платформы вместо лишних пакетов',
    },
    body: {
      en: 'Node ships http, fetch, AbortController, and node:test; browsers ship EventSource and CSS variables. Add a dependency only when it removes real work.',
      ru: 'В Node уже есть http, fetch, AbortController и node:test, в браузере есть EventSource и CSS-переменные. Пакет нужен только когда реально убирает сложность.',
    },
  },
  {
    index: '04',
    title: {
      en: 'Checks wired on every push',
      ru: 'Проверки на каждый пуш',
    },
    body: {
      en: 'Add CI, strict TypeScript checks, and static deployment from day one so shipping stays routine and reproducible.',
      ru: 'CI, строгий TypeScript и автодеплой подключаю с самого начала, чтобы выкладка оставалась спокойной и повторяемой.',
    },
  },
];
