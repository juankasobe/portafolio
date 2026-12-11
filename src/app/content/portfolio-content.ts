export interface HeroSocialLink {
  readonly href: string;
  readonly title: string;
  readonly ariaLabel: string;
  readonly iconClass: string;
}

export interface NavbarLink {
  readonly href: string;
  readonly fragment: string;
  readonly label: string;
}

export interface NavbarContent {
  readonly navAriaLabel: string;
  readonly brandLabel: string;
  readonly brandHref: string;
  readonly brandFragment: string;
  readonly avatar: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
  readonly links: readonly NavbarLink[];
}

export interface AmbientMedia {
  readonly videoSrc: string;
  readonly posterSrc: string;
  readonly width: number;
  readonly height: number;
}

export interface HeroContent {
  readonly greeting: string;
  readonly greetingIcon: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
  readonly name: string;
  readonly headline: string;
  readonly description: string;
  readonly photo: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
  readonly ambientMedia: AmbientMedia;
  readonly badge: string;
  readonly cv: {
    readonly href: string;
    readonly download: string;
    readonly title: string;
    readonly label: string;
  };
  readonly socialLinks: readonly HeroSocialLink[];
  readonly focusMetrics: readonly string[];
}

export interface EducationItem {
  readonly type: string;
  readonly title: string;
  readonly institution: string;
  readonly year?: string;
}

export interface SkillItem {
  readonly label: string;
  readonly src?: string;
  readonly width?: number;
  readonly height?: number;
}

export interface AboutContent {
  readonly kicker: string;
  readonly title: string;
  readonly intro: string;
  readonly highlights: readonly string[];
  readonly contactEmail: string;
  readonly educationLabel: string;
  readonly education: readonly EducationItem[];
  readonly skillsTitle: string;
  readonly skills: readonly SkillItem[];
}

export interface ProjectLink {
  readonly href: string;
  readonly title: string;
  readonly label: string;
  readonly ariaLabel: string;
  readonly iconClass: string;
}

export interface ProjectToolIcon {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface ProjectImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly className?: string;
}

export interface PortfolioProject {
  readonly mediaClass: string;
  readonly ambientMedia?: AmbientMedia;
  readonly images: readonly ProjectImage[];
  readonly type: string;
  readonly status: string;
  readonly title: string;
  readonly summary: string;
  readonly description: string;
  readonly role?: string;
  readonly stack: readonly string[];
  readonly highlights: readonly string[];
  readonly links: readonly ProjectLink[];
  readonly toolIcons: readonly ProjectToolIcon[];
}

export interface ProjectsContent {
  readonly kicker: string;
  readonly title: string;
  readonly items: readonly PortfolioProject[];
}

export interface ExperienceItem {
  readonly role: string;
  readonly company: string;
  readonly period?: string;
  readonly location?: string;
  readonly descriptionBeforeHighlight: string;
  readonly highlightedText: string;
  readonly descriptionAfterHighlight: string;
  readonly highlights: readonly string[];
}

export interface ExperienceContent {
  readonly kicker: string;
  readonly title: string;
  readonly items: readonly ExperienceItem[];
}

export interface BaseLink {
  readonly href: string;
  readonly label: string;
  readonly ariaLabel: string;
  readonly external?: boolean;
  readonly download?: string;
}

export interface ContactLink extends BaseLink {
  readonly iconClass: string;
}

export type FooterLink = BaseLink;

export interface ContactContent {
  readonly kicker: string;
  readonly title: string;
  readonly description: string;
  readonly emailLabel: string;
  readonly email: string;
  readonly links: readonly ContactLink[];
}

export interface FooterContent {
  readonly owner: string;
  readonly year: number;
  readonly summary: string;
  readonly links: readonly FooterLink[];
}

export const heroContent: HeroContent = {
  greeting: 'Hola',
  greetingIcon: {
    src: 'hola.png',
    alt: '',
    width: 48,
    height: 48,
  },
  name: 'Juan Carlos Soberón',
  headline: 'Desarrollador web y móvil en Angular e Ionic.',
  description:
    'Construyo aplicaciones móviles y frontends claros para uso diario, integrando bases de datos, sistemas Odoo y arquitectura mantenible desde Ambato, Ecuador.',
  photo: {
    src: 'selfie2.webp',
    alt: 'Foto de Juan Carlos Soberón',
    width: 666,
    height: 712,
  },
  ambientMedia: {
    videoSrc: 'motion/hero-ambient.mp4',
    posterSrc: 'motion/hero-poster.webp',
    width: 1280,
    height: 720,
  },
  badge: 'Angular · Ionic · Odoo · SQL',
  cv: {
    href: 'CV_Juan_Soberon.pdf',
    download: 'CV_Juan_Soberon.pdf',
    title: 'Descargar CV',
    label: 'Descargar CV',
  },
  socialLinks: [
    {
      href: 'https://www.linkedin.com/in/juan-sober%C3%B3n-573446277',
      title: 'LinkedIn',
      ariaLabel: 'Ver perfil de Juan Carlos Soberón en LinkedIn',
      iconClass: 'bi bi-linkedin whiteIcon icono',
    },
    {
      href: 'https://github.com/juankasobe',
      title: 'GitHub',
      ariaLabel: 'Ver perfil de Juan Carlos Soberón en GitHub',
      iconClass: 'bi bi-github whiteIcon icono',
    },
  ],
  focusMetrics: ['Apps móviles', 'Frontends Angular', 'Odoo & SQL', 'Ambato, Ecuador'],
};

export const navbarContent: NavbarContent = {
  navAriaLabel: 'Principal',
  brandLabel: 'Juan Soberón',
  brandHref: '#home',
  brandFragment: 'home',
  avatar: {
    src: 'selfie-avatar.webp',
    alt: 'Foto de Juan Soberón',
    width: 34,
    height: 34,
  },
  links: [
    { href: '#home', fragment: 'home', label: 'Inicio' },
    { href: '#about', fragment: 'about', label: 'Sobre mí' },
    { href: '#proyectos', fragment: 'proyectos', label: 'Proyectos' },
    { href: '#experiencia', fragment: 'experiencia', label: 'Experiencia' },
    { href: '#contacto', fragment: 'contacto', label: 'Contacto' },
  ],
};

export const aboutContent: AboutContent = {
  kicker: 'Perfil',
  title: 'Sobre mí',
  intro:
    'Me enfoco en cómo se construye y mantiene cada producto: interfaces responsivas con Angular e Ionic, aplicaciones locales con SQLite y trabajo real en sistemas empresariales y despliegues de Odoo.',
  highlights: [
    'Desarrollo de aplicaciones web y móviles con Angular, Ionic, Capacitor y SQLite.',
    'Experiencia en soporte de software, infraestructura y operación e implementaciones de Odoo.',
    'Uso de agentes y herramientas de IA en el flujo de desarrollo bajo criterio técnico, arquitectura limpia y pruebas automatizadas.',
  ],
  contactEmail: 'juanka5200@outlook.com',
  educationLabel: 'Estudios',
  education: [
    {
      type: 'Universidad',
      title: 'Ingeniería en Ciencias de la Computación',
      institution: 'Universidad Tecnológica Indoamérica',
      year: '2024',
    },
    {
      type: 'Certificado',
      title: 'Mobile Application Developer 2.0 HTTP and MQTT',
      institution: 'Universidad Tecnológica Indoamérica',
      year: '2024',
    },
  ],
  skillsTitle: 'Habilidades',
  skills: [
    { label: 'Angular', src: 'angular.png', width: 48, height: 48 },
    { label: 'Ionic', src: 'ionic.png', width: 48, height: 48 },
    { label: 'Odoo', src: 'odoo.png', width: 96, height: 96 },
    { label: 'SQLite' },
    { label: 'MySQL', src: 'mysql2.webp', width: 108, height: 72 },
    { label: 'PostgreSQL' },
    { label: 'Node.js', src: 'nodejs.webp', width: 108, height: 108 },
    { label: '.NET / C#', src: 'Net.webp', width: 108, height: 108 },
    { label: 'Java' },
    { label: 'Flujos con IA' },
  ],
};

export const projectsContent: ProjectsContent = {
  kicker: 'Trabajo seleccionado',
  title: 'Proyectos',
  items: [
    {
      mediaClass: 'desktop-media',
      ambientMedia: {
        videoSrc: 'motion/hero-ambient.mp4',
        posterSrc: 'motion/hero-poster.webp',
        width: 1280,
        height: 720,
      },
      images: [
        {
          src: 'ChromaColor/ChromaColor1.webp',
          alt: 'Estudio ChromaColor con vista previa en vivo, resumen de armonía cromática y barra flotante de acciones',
          width: 1024,
          height: 640,
        },
        {
          src: 'ChromaColor/ChromaColor2.webp',
          alt: 'Panel inspector de ChromaColor con motor OKLCH y auditoría de contraste WCAG 2.1 en tiempo real',
          width: 1024,
          height: 640,
        },
        {
          src: 'ChromaColor/ChromaColor3.webp',
          alt: 'Modal de exportación de ChromaColor en modo oscuro con variables CSS OKLCH y opciones para Tailwind v4',
          width: 1024,
          height: 640,
        },
      ],
      type: 'Angular · OKLCH · Gemini AI',
      status: 'Aplicación web',
      title: 'ChromaColor',
      summary:
        'Estudio interactivo de colorimetría OKLCH y design tokens con vista previa en vivo, auditoría WCAG y soporte de Gemini AI.',
      description:
        'Aplicación web construida con Angular 22 (Standalone y Signals), Tailwind CSS v4 y un motor perceptual OKLCH en TypeScript. Permite generar escalas 50–950, probar tokens semánticos claro/oscuro en una landing interactiva, auditar contraste WCAG 2.1 con corrección en un clic y exportar a CSS, Tailwind v4 o URL compartible.',
      role: 'Arquitectura en Angular 22 con Signals, motor OKLCH desacoplado en TypeScript, auditoría WCAG 2.1 en tiempo real e integración segura de Gemini AI con Netlify Functions.',
      stack: ['Angular 22', 'TypeScript', 'Tailwind CSS v4', 'Gemini AI', 'Netlify Functions'],
      highlights: [
        'Motor perceptual OKLCH que genera escalas 50–950, armonías de color, fondos cromáticos y sobrescrituras manuales por modo.',
        'Auditoría WCAG 2.1 en vivo sobre 9 pares críticos de contraste con reparación automática en un clic y exportación a CSS / Tailwind v4.',
        'Asistencia con Gemini AI vía Netlify Functions para sugerir paletas desde logotipos o descripciones y evaluar jerarquía visual.',
      ],
      links: [
        {
          href: 'https://github.com/juankasobe/ChromaColor',
          title: 'GitHub',
          label: 'Ver código',
          ariaLabel: 'Ver repositorio de ChromaColor en GitHub',
          iconClass: 'bi bi-github whiteIcon icono',
        },
        {
          href: 'https://chromacolor-vbmt.netlify.app',
          title: 'Demo en vivo',
          label: 'Ver demo',
          ariaLabel: 'Abrir aplicación ChromaColor en vivo',
          iconClass: 'bi bi-box-arrow-up-right whiteIcon icono',
        },
      ],
      toolIcons: [{ src: 'angular.png', alt: 'Angular', width: 48, height: 48 }],
    },
    {
      mediaClass: 'desktop-media',
      ambientMedia: {
        videoSrc: 'motion/hero-ambient.mp4',
        posterSrc: 'motion/hero-poster.webp',
        width: 1280,
        height: 720,
      },
      images: [
        {
          src: 'Runbook/Runbook1.webp',
          alt: 'Catálogo público de Runbook con búsqueda, filtros por sección y guías operativas',
          width: 1024,
          height: 640,
        },
        {
          src: 'Runbook/Runbook2.webp',
          alt: 'Vista de detalle de Runbook con síntoma, causa raíz, pasos y bloque de comandos',
          width: 1024,
          height: 640,
        },
        {
          src: 'Runbook/Runbook3.webp',
          alt: 'Panel Admin Studio de Runbook en modo demo local para gestionar guías y borradores',
          width: 1024,
          height: 640,
        },
      ],
      type: 'Angular · Firebase · Gemini AI',
      status: 'Aplicación web',
      title: 'Runbook',
      summary:
        'Base de conocimiento operativa de TI y Odoo con búsqueda instantánea, guías paso a paso y generación de borradores con IA.',
      description:
        'Aplicación web construida con Angular 19, Firebase (Cloud Firestore y Auth) y Gemini AI bajo arquitectura de puertos y adaptadores. Incluye catálogo público con búsqueda insensible a acentos, guías interactivas con progreso persistente y Admin Studio con generador de guías asistido por IA y modo demo aislado.',
      role: 'Arquitectura Ports & Adapters en Angular 19, generador de borradores con Gemini AI vía Netlify Functions autenticado con Firebase Auth, reglas de seguridad en Firestore y despliegue endurecido en Netlify.',
      stack: [
        'Angular 19',
        'Firebase Firestore',
        'Firebase Auth',
        'Gemini AI',
        'Netlify Functions',
        'TypeScript',
      ],
      highlights: [
        'Catálogo público con búsqueda instantánea, filtros por categoría y etiquetas, y atajos de teclado.',
        'Guías interactivas con checklist persistente, bloques de comandos copiables y tabla de contenidos.',
        'Generador de guías con Gemini AI vía Netlify Functions a partir de notas de incidencias, logs o capturas de error.',
        'Admin Studio protegido con Google Sign-In, reglas estrictas en Firestore y modo demo local aislado.',
      ],
      links: [
        {
          href: 'https://github.com/juankasobe/runbook',
          title: 'GitHub',
          label: 'Ver código',
          ariaLabel: 'Ver repositorio de Runbook en GitHub',
          iconClass: 'bi bi-github whiteIcon icono',
        },
        {
          href: 'https://runbook-notes.netlify.app',
          title: 'Demo en vivo',
          label: 'Ver demo',
          ariaLabel: 'Abrir aplicación Runbook en vivo',
          iconClass: 'bi bi-box-arrow-up-right whiteIcon icono',
        },
      ],
      toolIcons: [{ src: 'angular.png', alt: 'Angular', width: 48, height: 48 }],
    },
    {
      mediaClass: 'desktop-media',
      ambientMedia: {
        videoSrc: 'motion/hero-ambient.mp4',
        posterSrc: 'motion/hero-poster.webp',
        width: 1280,
        height: 720,
      },
      images: [
        {
          src: 'ControlInventario/ControlInventario1.webp',
          alt: 'Listado principal de Control Inventario con búsqueda, stock actual y paginación',
          width: 1024,
          height: 613,
        },
        {
          src: 'ControlInventario/ControlInventario2.webp',
          alt: 'Panel de ajuste de stock en Control Inventario con factura, fecha y tipo de operación',
          width: 1024,
          height: 383,
        },
        {
          src: 'ControlInventario/ControlInventario3.webp',
          alt: 'Formulario de Control Inventario para registrar nuevos productos',
          width: 750,
          height: 641,
        },
      ],
      type: 'Angular · Electron · Firestore',
      status: 'Aplicación de escritorio',
      title: 'Control Inventario',
      summary:
        'Aplicación de escritorio para gestión de productos, ajustes de stock e historial de movimientos con auditoría.',
      description:
        'Software de escritorio construido con Angular 19, Electron y Firebase Firestore. Permite administrar productos, registrar entradas y salidas de inventario mediante transacciones atómicas y consultar el historial paginado por producto.',
      role: 'Desarrollo full-stack de la app en Angular y Electron, modelo transaccional en Firestore y reglas de seguridad con pruebas automatizadas.',
      stack: ['Angular 19', 'Electron', 'Firebase Firestore', 'Angular Material', 'Tailwind CSS'],
      highlights: [
        'Actualizaciones transaccionales en Firestore para mantener consistencia entre stock e historial de auditoría.',
        'Reglas de seguridad y control de acceso por dispositivo validados con pruebas unitarias.',
        'Búsqueda, paginación y empaquetado de escritorio con Electron Forge y aislamiento seguro.',
      ],
      links: [
        {
          href: 'https://github.com/juankasobe/Control_Inventario',
          title: 'GitHub',
          label: 'Ver código',
          ariaLabel: 'Ver repositorio de Control Inventario en GitHub',
          iconClass: 'bi bi-github whiteIcon icono',
        },
      ],
      toolIcons: [{ src: 'angular.png', alt: 'Angular', width: 48, height: 48 }],
    },
    {
      mediaClass: 'app-media',
      ambientMedia: {
        videoSrc: 'motion/todoapp-ambient.mp4',
        posterSrc: 'motion/todoapp-poster.webp',
        width: 1280,
        height: 720,
      },
      images: [
        {
          src: 'DoneDay/DoneDay1.webp',
          alt: 'Pantalla principal de DoneDay con progreso y tareas pendientes',
          width: 720,
          height: 1559,
        },
        {
          src: 'DoneDay/DoneDay2.webp',
          alt: 'Formulario de DoneDay para crear una tarea con categoría y prioridad',
          width: 720,
          height: 1559,
        },
        {
          src: 'DoneDay/DoneDay3.webp',
          alt: 'Vista de categorías de DoneDay para organizar las tareas',
          width: 720,
          height: 1559,
        },
        {
          src: 'DoneDay/DoneDay4.webp',
          alt: 'Menú lateral de DoneDay con accesos a tareas y categorías',
          width: 720,
          height: 1559,
        },
      ],
      type: 'Ionic · Angular · Android',
      status: 'Aplicación Android',
      title: 'DoneDay',
      summary:
        'Gestor local de tareas con progreso visible, prioridades, fechas límite y categorías.',
      description:
        'Aplicación Android creada con Ionic y Angular que persiste las tareas localmente con SQLite. Permite crear tareas, organizarlas por categorías, filtrar por fecha límite y hacer seguimiento del avance.',
      role: 'Diseño de interfaz móvil, flujo de tareas y persistencia local con Capacitor y SQLite.',
      stack: ['Ionic', 'Angular', 'Capacitor', 'SQLite', 'Android'],
      highlights: [
        'Tareas locales organizadas por categorías.',
        'Progreso visible, prioridades y fechas límite.',
        'Marcado de tareas completadas y filtros por fecha.',
      ],
      links: [
        {
          href: 'https://github.com/juankasobe/ToDoApp',
          title: 'GitHub',
          label: 'Ver código',
          ariaLabel: 'Ver repositorio de DoneDay en GitHub',
          iconClass: 'bi bi-github whiteIcon icono',
        },
      ],
      toolIcons: [{ src: 'ionic.png', alt: 'Ionic', width: 48, height: 48 }],
    },
    {
      mediaClass: 'app-media',
      ambientMedia: {
        videoSrc: 'motion/domotica-ambient.mp4',
        posterSrc: 'motion/domotica-poster.webp',
        width: 1280,
        height: 720,
      },
      images: [
        {
          src: 'app.webp',
          alt: 'Vista de la app de domótica',
          width: 230,
          height: 235,
          className: 'app-preview',
        },
      ],
      type: 'Ionic · Mobile',
      status: 'Aplicación Android',
      title: 'App de domótica',
      summary: 'Control móvil para luces inteligentes desde una interfaz simple y directa.',
      description:
        'El proyecto resuelve la necesidad de administrar luces del hogar desde un dispositivo Android, conectando una experiencia móvil clara con acciones de control para domótica.',
      role: 'Diseño de la interfaz móvil, estructura de la app y flujo principal de control.',
      stack: ['Ionic', 'Angular', 'Android'],
      highlights: [
        'Interfaz enfocada en acciones rápidas para encender, apagar y gestionar luces inteligentes.',
        'Navegación móvil directa pensada para control cotidiano desde Android.',
        'Estructura modular en Ionic y Angular preparada para integrar dispositivos conectados.',
      ],
      links: [
        {
          href: 'https://github.com/juankasobe/smartHome',
          title: 'GitHub',
          label: 'Ver código',
          ariaLabel: 'Ver repositorio de la app de domótica en GitHub',
          iconClass: 'bi bi-github whiteIcon icono',
        },
      ],
      toolIcons: [{ src: 'ionic.png', alt: 'Ionic', width: 48, height: 48 }],
    },
  ],
};

export const experienceContent: ExperienceContent = {
  kicker: 'Trayectoria',
  title: 'Experiencia',
  items: [
    {
      role: 'Soporte técnico e implementaciones Odoo',
      company: 'Mazpartes',
      descriptionBeforeHighlight: 'Soporte técnico y operación empresarial para ',
      highlightedText: 'Mazpartes',
      descriptionAfterHighlight:
        ', combinando mantenimiento de infraestructura, operación contable en Odoo e implementaciones del sistema para empresas clientes.',
      highlights: [
        'Implementaciones de Odoo para otras empresas, acompañando la puesta en marcha y configuración inicial.',
        'Operación del sistema contable Odoo en flujos diarios de gestión empresarial.',
        'Instalación de hardware y adecuación de equipos para operación interna.',
        'Mantenimiento técnico preventivo y correctivo para asegurar continuidad operativa.',
      ],
    },
    {
      role: 'Soporte técnico de software e infraestructura',
      company: 'Incomis',
      period: 'Feb 2023 – Ago 2023',
      location: 'Ambato, Ecuador',
      descriptionBeforeHighlight:
        'Experiencia en soporte técnico, mantenimiento y corrección de incidencias para sistemas empresariales dentro de ',
      highlightedText: 'Incomis',
      descriptionAfterHighlight:
        ', empresa de tecnología de la información ubicada en Ambato, Ecuador.',
      highlights: [
        'Diagnóstico y resolución de incidencias de hardware, software y sistemas empresariales.',
        'Mantenimiento preventivo y correctivo para reducir fallas en entornos internos.',
        'Soporte técnico directo a usuarios finales, documentación de soluciones y escalamiento de casos.',
      ],
    },
  ],
};

export const contactContent: ContactContent = {
  kicker: 'Contacto',
  title: 'Conversemos sobre tu próxima interfaz web o móvil.',
  description:
    'Si necesitas una aplicación clara, responsiva y conectada a datos, puedes revisar mis perfiles profesionales o copiar mi correo.',
  emailLabel: 'Correo',
  email: 'juanka5200@outlook.com',
  links: [
    {
      href: 'https://www.linkedin.com/in/juan-sober%C3%B3n-573446277',
      label: 'LinkedIn',
      ariaLabel: 'Ver perfil de Juan Carlos Soberón en LinkedIn',
      iconClass: 'bi bi-linkedin whiteIcon icono',
      external: true,
    },
    {
      href: 'https://github.com/juankasobe',
      label: 'GitHub',
      ariaLabel: 'Ver perfil de Juan Carlos Soberón en GitHub',
      iconClass: 'bi bi-github whiteIcon icono',
      external: true,
    },
    {
      href: 'CV_Juan_Soberon.pdf',
      label: 'CV',
      ariaLabel: 'Descargar CV de Juan Carlos Soberón',
      iconClass: 'bi bi-file-earmark-person whiteIcon icono',
      download: 'CV_Juan_Soberon.pdf',
    },
  ],
};

export const footerContent: FooterContent = {
  owner: 'Juan Carlos Soberón',
  year: new Date().getFullYear(),
  summary: 'Desarrollo web y móvil con Angular, Ionic, Odoo y bases de datos.',
  links: [
    {
      href: '#home',
      label: 'Inicio',
      ariaLabel: 'Volver al inicio del portafolio',
    },
    {
      href: 'https://www.linkedin.com/in/juan-sober%C3%B3n-573446277',
      label: 'LinkedIn',
      ariaLabel: 'Ver perfil de Juan Carlos Soberón en LinkedIn',
      external: true,
    },
    {
      href: 'https://github.com/juankasobe',
      label: 'GitHub',
      ariaLabel: 'Ver perfil de Juan Carlos Soberón en GitHub',
      external: true,
    },
    {
      href: 'CV_Juan_Soberon.pdf',
      label: 'CV',
      ariaLabel: 'Descargar CV de Juan Carlos Soberón',
      download: 'CV_Juan_Soberon.pdf',
    },
  ],
};
