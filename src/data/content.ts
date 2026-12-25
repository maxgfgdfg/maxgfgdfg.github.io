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
  statusLabel: LocalizedText;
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
  index: string;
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
    role: { en: 'Fullstack Developer', ru: 'Fullstack-разработчик' },
    lead: {
      en: 'I build web applications end to end, from typed APIs and database schemas to responsive interfaces that stay fast under real load.',
      ru: 'Пишу веб-приложения целиком: от типизированных API и схем баз данных до быстрых, отзывчивых интерфейсов.',
    },
    ctaProjects: { en: 'View projects', ru: 'Смотреть проекты' },
    ctaGithub: { en: 'GitHub', ru: 'GitHub' },
    ctaPalette: { en: 'Command palette', ru: 'Палитра команд' },
    manifestFile: 'profile.manifest',
    manifestState: { en: 'ONLINE', ru: 'В СЕТИ' },
    manifestRows: {
      handle: { en: 'handle', ru: 'аккаунт' },
      focus: { en: 'focus', ru: 'профиль' },
      focusVal: { en: 'API, Realtime UI, Infra', ru: 'API, realtime UI, инфра' },
      stack: { en: 'core', ru: 'база' },
      stackVal: 'TypeScript · React 19 · Node.js',
      repos: { en: 'selected', ru: 'проекты' },
      reposVal: { en: '3 active repositories', ru: '3 активных репозитория' },
      deploy: { en: 'hosting', ru: 'хостинг' },
      deployVal: 'GitHub Pages · Actions',
    },
    manifestFoot: { en: 'Public source only', ru: 'Только открытый код' },
    copyHandle: { en: 'Copy GitHub', ru: 'Скопировать' },
    copied: { en: 'Copied', ru: 'Скопировано' },
  },
  work: {
    eyebrow: { en: '01 / Selected work', ru: '01 / Избранные проекты' },
    title: { en: 'Repositories built to run cleanly', ru: 'Репозитории и рабочие системы' },
    desc: {
      en: 'A small set of focused projects covering realtime fullstack tooling, static deployment pipelines, and experimental scripts.',
      ru: 'Небольшой набор проектов: fullstack-платформа мониторинга, статический пайплайн портфолио и песочница для скриптов.',
    },
    filters: {
      all: { en: 'All', ru: 'Все' },
      fullstack: { en: 'Fullstack', ru: 'Fullstack' },
      frontend: { en: 'Frontend', ru: 'Frontend' },
      experiments: { en: 'Experiments', ru: 'Эксперименты' },
    },
    inspect: { en: 'Architecture notes', ru: 'Архитектура' },
    source: { en: 'Repository', ru: 'Репозиторий' },
    liveSite: { en: 'Live site', ru: 'Сайт' },
    archHeader: { en: 'Monorepo topology', ru: 'Схема монорепозитория' },
    archHint: { en: 'Select a layer', ru: 'Выберите слой' },
    dialogHighlights: { en: 'Key design decisions', ru: 'Ключевые решения' },
    dialogStack: { en: 'Stack', ru: 'Стек' },
    dialogArch: { en: 'Architecture overview', ru: 'Обзор архитектуры' },
    copyRepoUrl: { en: 'Copy repo URL', ru: 'Копировать URL' },
    close: { en: 'Close', ru: 'Закрыть' },
  },
  stack: {
    eyebrow: { en: '02 / Engineering stack', ru: '02 / Инженерный стек' },
    title: { en: 'Tools I ship with', ru: 'Инструменты в работе' },
    desc: {
      en: 'Grouped by layer rather than badge volume. I reach for standard platform primitives before adding abstractions.',
      ru: 'Сгруппировано по слоям, без лишней пёстрой витрины. Сначала стандартные возможности платформы, потом зависимости.',
    },
  },
  principles: {
    eyebrow: { en: '03 / How I build', ru: '03 / Принципы работы' },
    title: { en: 'Engineering habits', ru: 'Как я проектирую и пишу код' },
    desc: {
      en: 'Short notes on the defaults I stick to when taking a feature from schema to production.',
      ru: 'Короткие правила, которых придерживаюсь от схемы данных до публикации.',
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
      work: { en: 'Jump to Selected Work', ru: 'Перейти к проектам' },
      stack: { en: 'Jump to Engineering Stack', ru: 'Перейти к стеку' },
      principles: { en: 'Jump to How I Build', ru: 'Перейти к принципам' },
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
    kindLabel: { en: 'Flagship monorepo', ru: 'Флагманский монорепозиторий' },
    statusLabel: { en: 'Active', ru: 'Активен' },
    summary: {
      en: 'Real-time service and incident operations platform with a typed Node.js API, Server-Sent Events live stream, React 19 dashboard, and Docker Compose setup.',
      ru: 'Платформа мониторинга сервисов и инцидентов в реальном времени: типизированный API на Node.js, поток Server-Sent Events, дашборд на React 19 и запуск через Docker Compose.',
    },
    architectureNotes: {
      en: 'Organized as a three-part workspace where API and frontend import the exact same TypeScript domain types. Health probes run with AbortController timeouts, updates fan out over a native SSE stream, and the UI switches to an interactive Local Demo Mode when the backend is offline.',
      ru: 'Собран как монорепозиторий из трёх частей: API и фронтенд используют одни и те же TypeScript-типы. HTTP-проверки работают с таймаутами AbortController, обновления приходят по нативному SSE-потоку, а без бэкенда интерфейс переключается в локальный демо-режим.',
    },
    highlights: {
      en: [
        'Shared domain contracts in packages/shared across server and UI',
        'Native node:http REST API with SSE stream (/api/stream) and JSON fallback storage',
        'HTTP latency probes using AbortController timeouts and rolling history',
        'Graceful Local Demo Mode in React 19 when the API is unreachable',
      ],
      ru: [
        'Общие контракты типов в packages/shared для сервера и интерфейса',
        'REST API на node:http с SSE-потоком (/api/stream) и опциональным JSON-хранилищем',
        'HTTP-проверки задержки с таймаутами через AbortController и историей замеров',
        'Автоматический локальный демо-режим в React 19, если API недоступен',
      ],
    },
    stack: ['TypeScript', 'Node.js', 'React 19', 'SSE', 'Docker', 'node:test'],
    archLayers: [
      {
        id: 'web',
        label: 'apps/web',
        path: 'apps/web/',
        summary: {
          en: 'React 19 + Vite dark operations console subscribing to EventSource updates, SVG latency sparklines, status filters, and EN/RU toggle.',
          ru: 'Дашборд на React 19 и Vite с подпиской на EventSource, SVG-графиками задержки, фильтрами статусов и переключателем EN/RU.',
        },
      },
      {
        id: 'api',
        label: 'apps/api',
        path: 'apps/api/',
        summary: {
          en: 'Dependency-free node:http server exposing health, service CRUD, probes, incident lifecycle routes, and the /api/stream SSE channel.',
          ru: 'Сервер на node:http без лишних зависимостей: маршруты health, CRUD сервисов, проверки, инциденты и поток /api/stream.',
        },
      },
      {
        id: 'shared',
        label: 'packages/shared',
        path: 'packages/shared/',
        summary: {
          en: 'Single source of truth for Service, LatencySample, Incident, OpsSnapshot, and StreamEvent types imported across both apps.',
          ru: 'Единый источник типов Service, LatencySample, Incident, OpsSnapshot и StreamEvent для обоих приложений.',
        },
      },
      {
        id: 'infra',
        label: 'docker + ci',
        path: 'docker-compose.yml',
        summary: {
          en: 'Multi-container Docker Compose setup plus GitHub Actions running node:test integration tests and verifying the Vite build on push.',
          ru: 'Сборка контейнеров через Docker Compose и GitHub Actions с интеграционными тестами node:test и проверкой сборки Vite.',
        },
      },
    ],
  },
  {
    id: 'maxgfgdfg-site',
    index: '02',
    name: 'maxgfgdfg.github.io',
    repoUrl: 'https://github.com/maxgfgdfg/maxgfgdfg.github.io',
    liveUrl: 'https://maxgfgdfg.github.io',
    category: 'frontend',
    kindLabel: { en: 'Portfolio & CI/CD', ru: 'Портфолио и CI/CD' },
    statusLabel: { en: 'Live', ru: 'Онлайн' },
    summary: {
      en: 'This portfolio website built with React 19, TypeScript, Vite, custom CSS design tokens, and an automated GitHub Pages workflow.',
      ru: 'Этот сайт-портфолио на React 19, TypeScript и Vite со своими CSS-токенами и автоматической публикацией в GitHub Pages.',
    },
    architectureNotes: {
      en: 'Zero UI framework bloat. Typography, colors, spacing, and compositor-only motion curves live in CSS custom properties. State stays local: bilingual EN/RU toggle in localStorage, keyboard-first Ctrl+K command palette, and GitHub Actions workflow deployment straight from main.',
      ru: 'Без тяжёлых UI-фреймворков. Типографика, палитра, отступы и композитные анимации вынесены в CSS-переменные. Локальный стейт отвечает за язык EN/RU в localStorage и командную палитру Ctrl+K, а деплой запускается в GitHub Actions из main.',
    },
    highlights: {
      en: [
        'Bilingual EN/RU switcher persisted in localStorage',
        'Keyboard-accessible Ctrl+K / Cmd+K command palette',
        'Compositor-only transitions honoring prefers-reduced-motion',
        'GitHub Actions workflow building and deploying ./dist to Pages',
      ],
      ru: [
        'Переключатель EN/RU с сохранением в localStorage',
        'Командная палитра Ctrl+K / Cmd+K с навигацией с клавиатуры',
        'Композитные переходы с учётом prefers-reduced-motion',
        'Деплой ./dist в GitHub Pages через GitHub Actions',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Vite', 'CSS Tokens', 'GitHub Pages'],
    pipelineSteps: ['push:main', 'tsc --noEmit', 'vite build', 'pages:live'],
  },
  {
    id: 'hype-lab',
    index: '03',
    name: 'hype-lab',
    repoUrl: 'https://github.com/maxgfgdfg/hype-lab',
    category: 'experiments',
    kindLabel: { en: 'Sandbox', ru: 'Песочница' },
    statusLabel: { en: 'Active', ru: 'Активен' },
    summary: {
      en: 'Experimental playground for quick ideas, standalone JavaScript scripts, and rough prototypes before they turn into dedicated tools.',
      ru: 'Экспериментальная песочница для идей, отдельных JavaScript-скриптов и быстрых прототипов до выделения в отдельные проекты.',
    },
    architectureNotes: {
      en: 'Kept intentionally lightweight so trying an algorithm, API pattern, or interaction idea takes minutes instead of spinning up a full project template. Anything that proves useful gets extracted with proper tests and documentation.',
      ru: 'Репозиторий специально оставлен лёгким, чтобы проверять гипотезы, скрипты и интерфейсные идеи без лишней настройки. То, что оказывается полезным, переносится в отдельный репозиторий с тестами и документацией.',
    },
    highlights: {
      en: [
        'Isolated scratch space for fast JavaScript experiments',
        'Low ceremony setup for testing APIs and browser behaviors',
        'Acts as an incubator before promoting work to full repos',
      ],
      ru: [
        'Изолированное место для быстрых экспериментов на JavaScript',
        'Минимум конфигурации для проверки API и поведения браузера',
        'Служит полигоном перед переносом решений в отдельные репозитории',
      ],
    },
    stack: ['JavaScript', 'Prototypes', 'Scripts'],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'frontend',
    index: '01',
    title: { en: 'Frontend', ru: 'Frontend' },
    note: {
      en: 'Typed component architecture, accessible interactions, and predictable client state.',
      ru: 'Типизированные компоненты, доступные интерфейсы и предсказуемое состояние.',
    },
    items: ['TypeScript', 'JavaScript', 'React 19', 'Next.js', 'Tailwind CSS', 'HTML / CSS'],
  },
  {
    id: 'backend',
    index: '02',
    title: { en: 'Backend', ru: 'Backend' },
    note: {
      en: 'Explicit REST contracts, streaming updates, validation at boundaries, and clear error shapes.',
      ru: 'Явные REST-контракты, потоковые обновления, валидация на границах и понятные ошибки.',
    },
    items: ['Node.js', 'Express', 'Fastify', 'REST APIs', 'SSE', 'Python'],
  },
  {
    id: 'infra',
    index: '03',
    title: { en: 'Data & Infra', ru: 'Данные и инфра' },
    note: {
      en: 'Lean queries, reproducible containers, and predictable Linux deployment targets.',
      ru: 'Короткие запросы, воспроизводимые контейнеры и предсказуемое окружение на Linux.',
    },
    items: ['PostgreSQL', 'Redis', 'Docker', 'Linux'],
  },
  {
    id: 'tooling',
    index: '04',
    title: { en: 'Tooling', ru: 'Инструменты' },
    note: {
      en: 'Fast builds, automated typechecks, and clean release pipelines on every push.',
      ru: 'Быстрые сборки, проверка типов и автоматические пайплайны на каждый коммит.',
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
      en: 'Share domain interfaces between backend handlers and frontend views so payload mismatches fail during typecheck instead of in a browser session.',
      ru: 'Общие интерфейсы для обработчиков бэкенда и компонентов фронтенда ловят расхождения при проверке типов, а не у пользователя.',
    },
  },
  {
    index: '02',
    title: {
      en: 'Honest states and safe fallbacks',
      ru: 'Честные состояния и безопасный откат',
    },
    body: {
      en: 'Time out external probes explicitly, surface real failures clearly, and provide offline demo paths where visitors need to explore an interface without running a server.',
      ru: 'Явные таймауты на внешние запросы, понятные сообщения об ошибках и демо-режим там, где интерфейс должен работать и без запущенного сервера.',
    },
  },
  {
    index: '03',
    title: {
      en: 'Native primitives before extra packages',
      ru: 'Возможности платформы вместо лишних пакетов',
    },
    body: {
      en: 'Node already ships http, fetch, AbortController, and test runners; browsers already ship EventSource and CSS custom properties. Add dependencies only when they remove real complexity.',
      ru: 'В Node уже есть http, fetch, AbortController и раннер тестов, в браузере есть EventSource и CSS-переменные. Зависимость нужна только когда реально убирает сложность.',
    },
  },
  {
    index: '04',
    title: {
      en: 'Automated verification on every push',
      ru: 'Автоматические проверки на каждый пуш',
    },
    body: {
      en: 'Wire CI, strict TypeScript checks, and static deployment right at project creation so shipping stays boring and reproducible.',
      ru: 'С самого старта подключаю CI, строгий TypeScript и автодеплой, чтобы релизы оставались предсказуемыми и повторяемыми.',
    },
  },
];
