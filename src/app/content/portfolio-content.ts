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
}

export interface SkillItem {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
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
}

export interface ContactLink extends BaseLink {
  readonly iconClass: string;
  readonly download?: string;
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
  headline: 'Desarrollador web y móvil enfocado en Angular e Ionic.',
  description:
    'Diseño y construyo interfaces responsivas, aplicaciones móviles y soluciones conectadas a datos con una base técnica clara y mantenible.',
  photo: {
    src: 'selfie2.webp',
    alt: 'Foto de Juan Carlos Soberón',
    width: 666,
    height: 712,
  },
  badge: 'Angular · Ionic · MySQL',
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
  focusMetrics: ['Apps móviles', 'Frontends responsivos', 'Datos SQL'],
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
    'Soy desarrollador web y móvil con foco en construir interfaces claras, responsivas y mantenibles. Trabajo principalmente con Angular e Ionic, integrando bases de datos y cuidando que cada solución sea simple de usar y fácil de evolucionar.',
  highlights: [
    'Desarrollo de interfaces web y móviles con Angular, Ionic, HTML y CSS.',
    'Base técnica en Ingeniería en Ciencias de la Computación.',
    'Interés en soluciones conectadas a datos y experiencias responsivas.',
  ],
  contactEmail: 'juanka5200@outlook.com',
  educationLabel: 'Estudios',
  education: [
    {
      type: 'Universidad',
      title: 'Ingeniería en Ciencias de la Computación',
      institution: 'Universidad Tecnológica Indoamérica',
    },
    {
      type: 'Certificado',
      title: 'Mobile Application Developer 2.0 Http And Mqtt',
      institution: 'Universidad Tecnológica Indoamérica',
    },
  ],
  skillsTitle: 'Habilidades',
  skills: [
    { src: 'angular.png', alt: 'Angular', width: 48, height: 48 },
    { src: 'boot.png', alt: 'Bootstrap', width: 48, height: 48 },
    { src: 'nodejs.webp', alt: 'Node.js', width: 108, height: 108 },
    { src: 'Net.webp', alt: '.NET', width: 108, height: 108 },
    { src: 'mysql2.webp', alt: 'MySQL', width: 108, height: 72 },
  ],
};

export const projectsContent: ProjectsContent = {
  kicker: 'Trabajo seleccionado',
  title: 'Proyectos',
  items: [
    {
      mediaClass: 'app-media',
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
        'Interfaz enfocada en acciones rápidas para controlar luces inteligentes.',
        'Experiencia móvil pensada para uso cotidiano y navegación sencilla.',
        'Base técnica alineada con desarrollo web/móvil y componentes reutilizables.',
      ],
      links: [
        {
          href: 'https://github.com/juankasobe/smartHome.git',
          title: 'GitHub',
          ariaLabel: 'Ver repositorio de la app de domótica en GitHub',
          iconClass: 'bi bi-github whiteIcon icono',
        },
      ],
      toolIcons: [{ src: 'ionic.png', alt: 'Ionic', width: 48, height: 48 }],
    },
    {
      mediaClass: 'app-media',
      images: [
        {
          src: 'DoneDay/DoneDay1.webp',
          alt: 'Pantalla principal de ToDoApp con progreso y tareas pendientes',
          width: 720,
          height: 1559,
        },
        {
          src: 'DoneDay/DoneDay2.webp',
          alt: 'Formulario de ToDoApp para crear una tarea con categoría y prioridad',
          width: 720,
          height: 1559,
        },
        {
          src: 'DoneDay/DoneDay3.webp',
          alt: 'Vista de categorías de ToDoApp para organizar las tareas',
          width: 720,
          height: 1559,
        },
        {
          src: 'DoneDay/DoneDay4.webp',
          alt: 'Menú lateral de ToDoApp con accesos a tareas y categorías',
          width: 720,
          height: 1559,
        },
      ],
      type: 'Ionic · Angular · Android',
      status: 'Aplicación Android',
      title: 'ToDoApp',
      summary:
        'Organizador local de tareas con progreso, prioridades, fechas límite y categorías.',
      description:
        'Aplicación Android con Ionic y Angular que guarda las tareas localmente con SQLite. Permite crear tareas, organizarlas por categorías, filtrar por fecha límite y marcarlas como completadas.',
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
          ariaLabel: 'Ver repositorio de ToDoApp en GitHub',
          iconClass: 'bi bi-github whiteIcon icono',
        },
      ],
      toolIcons: [{ src: 'ionic.png', alt: 'Ionic', width: 48, height: 48 }],
    },
    {
      mediaClass: 'app-media',
      images: [
        {
          src: 'FinanzasApp/FinanzasApp1.webp',
          alt: 'Dashboard de FinanzasApp con balance, ingresos, gastos y presupuestos',
          width: 720,
          height: 1559,
        },
        {
          src: 'FinanzasApp/FinanzasApp2.webp',
          alt: 'Pantalla de transacciones de FinanzasApp para registrar movimientos',
          width: 720,
          height: 1559,
        },
        {
          src: 'FinanzasApp/FinanzasApp3.webp',
          alt: 'Pantalla de categorías de FinanzasApp con categorías integradas',
          width: 720,
          height: 1559,
        },
      ],
      type: 'Kotlin · Jetpack Compose · Android',
      status: 'Aplicación Android',
      title: 'FinanzasApp',
      summary:
        'Seguimiento financiero local de ingresos, gastos y presupuestos mensuales por categoría.',
      description:
        'Aplicación Android offline con Kotlin y Jetpack Compose que mantiene los datos en el dispositivo. Muestra ingresos, gastos, balance neto y transacciones recientes del mes, además del estado de los presupuestos por categoría.',
      stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Android'],
      highlights: [
        'Registro local de ingresos y gastos.',
        'Balance neto y transacciones recientes del mes.',
        'Presupuestos mensuales por categoría con estados al límite o excedidos.',
      ],
      links: [
        {
          href: 'https://github.com/juankasobe/finanzasApp',
          title: 'GitHub',
          ariaLabel: 'Ver repositorio de FinanzasApp en GitHub',
          iconClass: 'bi bi-github whiteIcon icono',
        },
      ],
      toolIcons: [],
    },
  ],
};

export const experienceContent: ExperienceContent = {
  kicker: 'Trayectoria',
  title: 'Experiencia',
  items: [
    {
      role: 'Soporte técnico de software e infraestructura',
      company: 'Incomis',
      descriptionBeforeHighlight:
        'Experiencia en soporte técnico, mantenimiento y corrección de incidencias para sistemas empresariales dentro de ',
      highlightedText: 'Incomis',
      descriptionAfterHighlight:
        ', empresa de tecnología de la información ubicada en Ambato, Ecuador.',
      highlights: [
        'Atención de problemas relacionados con software e infraestructura.',
        'Apoyo en mantenimiento y revisión de sistemas empresariales.',
        'Corrección de errores reportados en entornos de uso interno.',
      ],
    },
    {
      role: 'Soporte técnico',
      company: 'Mazpartes',
      descriptionBeforeHighlight: 'Soporte técnico para ',
      highlightedText: 'Mazpartes',
      descriptionAfterHighlight:
        ' en tareas de mantenimiento, instalación de hardware y operación del sistema contable Odoo.',
      highlights: [
        'Mantenimiento técnico.',
        'Instalación de hardware.',
        'Operación del sistema contable Odoo.',
        'Implementaciones de Odoo para otras empresas.',
      ],
    },
  ],
};

export const contactContent: ContactContent = {
  kicker: 'Contacto',
  title: 'Conversemos sobre tu próxima interfaz web o móvil.',
  description:
    'Si necesitás una aplicación clara, responsiva y conectada a datos, podés revisar mis perfiles profesionales o copiar mi correo.',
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
  summary: 'Desarrollo web y móvil con Angular, Ionic y bases de datos.',
  links: [
    {
      href: '#home',
      label: 'Inicio',
      ariaLabel: 'Volver al inicio del portafolio',
    },
    {
      href: 'https://github.com/juankasobe',
      label: 'GitHub',
      ariaLabel: 'Ver perfil de Juan Carlos Soberón en GitHub',
      external: true,
    },
  ],
};
