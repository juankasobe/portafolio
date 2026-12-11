import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  const renderPortfolio = () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    return { fixture, compiled: fixture.nativeElement as HTMLElement };
  };

  const waitForDialogClose = (dialog: HTMLDialogElement) =>
    new Promise<void>((resolve) =>
      dialog.addEventListener('close', () => resolve(), { once: true })
    );

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'portafolio' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('portafolio');
  });

  it('should render the portfolio owner name', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Juan Carlos Soberón');
  });

  it('should render the main portfolio sections', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('#home')).not.toBeNull();
    expect(compiled.querySelector('#about')).not.toBeNull();
    expect(compiled.querySelector('#proyectos')).not.toBeNull();
    expect(compiled.querySelector('#experiencia')).not.toBeNull();
    expect(compiled.querySelector('#contacto')).not.toBeNull();
    expect(compiled.querySelector('footer')).not.toBeNull();
  });

  it('should expose the downloadable CV link', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const cvLink = compiled.querySelector(
      'a[download="CV_Juan_Soberon.pdf"]'
    ) as HTMLAnchorElement | null;

    expect(cvLink).not.toBeNull();
    expect(cvLink?.getAttribute('href')).toBe('CV_Juan_Soberon.pdf');
    expect(cvLink?.textContent).toContain('Descargar CV');
  });

  it('should focus the public content on web and mobile development', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const pageText = compiled.textContent ?? '';
    const heroText = compiled.querySelector('#home')?.textContent ?? '';

    expect(heroText).toContain('Desarrollador web y móvil en Angular e Ionic');
    expect(heroText).toContain('Angular · Ionic · Odoo · SQL');
    expect(heroText).toContain('Apps móviles');
    expect(heroText).toContain('Odoo & SQL');
    expect(heroText).toContain('Ambato, Ecuador');
    expect(heroText).not.toContain('Kotlin');
    expect(heroText).not.toContain('Compose');
    expect(pageText).not.toContain('videojuegos');
    expect(pageText).not.toContain('Godot');
    expect(pageText).not.toContain('Mario');
    expect(pageText).not.toContain('0996152788');
    expect(pageText).not.toContain('SQL Server');
  });

  it('should present a concrete about profile with labeled skills and education years', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const aboutText = compiled.querySelector('#about')?.textContent ?? '';
    const skillsText = compiled.querySelector('.skills-list')?.textContent ?? '';
    const odooLogo = compiled.querySelector<HTMLImageElement>('.skills-list img[src="odoo.png"]');

    expect(aboutText).toContain('herramientas de IA en el flujo de desarrollo');
    expect(aboutText).toContain('Angular e Ionic');
    expect(aboutText).toContain('Ingeniería en Ciencias de la Computación');
    expect(aboutText).toContain('2024');
    expect(aboutText).not.toContain('Kotlin');
    expect(aboutText).not.toContain('Compose');
    expect(aboutText).not.toContain('SQL Server');

    expect(skillsText).toContain('Angular');
    expect(skillsText).toContain('Ionic');
    expect(skillsText).toContain('Odoo');
    expect(skillsText).toContain('Flujos con IA');
    expect(skillsText).toContain('SQLite');
    expect(skillsText).not.toContain('Desarrollo con IA');
    expect(skillsText).not.toContain('Agentes de IA');
    expect(skillsText).not.toContain('Kotlin');
    expect(skillsText).not.toContain('Compose');
    expect(skillsText).not.toContain('SQL Server');

    expect(odooLogo).not.toBeNull();
    expect(odooLogo?.getAttribute('width')).toBe('96');
    expect(odooLogo?.getAttribute('height')).toBe('96');
    expect(odooLogo?.getAttribute('loading')).toBe('lazy');
  });

  it('should render skills below the education cards in the about details column', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const aboutDetails = compiled.querySelector('.about-details');
    const educationGrid = aboutDetails?.querySelector('.education-grid');
    const skillsPanel = aboutDetails?.querySelector('.skills-panel');

    expect(aboutDetails).not.toBeNull();
    expect(educationGrid).not.toBeNull();
    expect(skillsPanel).not.toBeNull();
    expect(educationGrid?.compareDocumentPosition(skillsPanel as Node)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING
    );
  });

  it('should describe support and maintenance experience accurately', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const pageText = compiled.textContent ?? '';

    expect(pageText).toContain('Mazpartes');
    expect(pageText).toContain('Implementaciones de Odoo para otras empresas');
    expect(pageText).toContain('Operación del sistema contable Odoo');
    expect(pageText).toContain('Instalación de hardware');
    expect(pageText).toContain('Incomis');
    expect(pageText).toContain('Feb 2023 – Ago 2023');
    expect(pageText).toContain('soporte técnico, mantenimiento y corrección de incidencias');
    expect(pageText).toContain('hardware, software y sistemas empresariales');
  });

  it('should explain the domotics project value and stack', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const pageText = compiled.textContent ?? '';
    const projectLink = compiled.querySelector(
      'a.project-link-pill[aria-label="Ver repositorio de la app de domótica en GitHub"]'
    ) as HTMLAnchorElement | null;

    expect(pageText).toContain('Control móvil para luces inteligentes');
    expect(pageText).toContain('Rol');
    expect(pageText).toContain('Ionic');
    expect(pageText).toContain('Angular');
    expect(projectLink).not.toBeNull();
    expect(projectLink?.textContent).toContain('Ver código');
    expect(projectLink?.getAttribute('href')).toBe('https://github.com/juankasobe/smartHome');
  });

  it('should render projects in an accessible manually controlled carousel', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const carousel = compiled.querySelector<HTMLElement>('.projects-carousel');
    const slides = Array.from(compiled.querySelectorAll<HTMLElement>('.project-slide'));
    const controls = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.carousel-arrow'));
    const carouselShell = compiled.querySelector('.projects-carousel-shell');

    expect(carousel).not.toBeNull();
    expect(carouselShell?.querySelector('.projects-carousel')).toBe(carousel);
    expect(carouselShell?.querySelector('.projects-carousel-controls')).not.toBeNull();
    expect(carousel?.getAttribute('role')).toBe('region');
    expect(carousel?.getAttribute('aria-roledescription')).toBe('carrusel');
    expect(carousel?.getAttribute('aria-label')).toBe('Carrusel de proyectos');
    expect(carousel?.getAttribute('aria-describedby')).toBe('projects-carousel-instructions');
    expect(carousel?.getAttribute('aria-live')).toBe('off');
    expect(carousel?.getAttribute('tabindex')).toBe('0');
    expect(compiled.querySelector('.projects-track')?.tagName).toBe('OL');
    expect(slides.length).toBe(5);
    expect(slides[0]?.getAttribute('id')).toBe('project-0');
    expect(slides[0]?.querySelector('article')?.getAttribute('aria-roledescription')).toBe(
      'diapositiva'
    );
    expect(compiled.querySelector('.projects-pagination')).toBeNull();
    expect(compiled.querySelectorAll('a.carousel-control').length).toBe(0);
    expect(controls.length).toBe(2);
    expect(controls[0]?.getAttribute('type')).toBe('button');
    expect(controls[0]?.getAttribute('aria-label')).toBe('Mostrar proyecto anterior');
    expect(controls[0]?.disabled).toBeTrue();
    expect(controls[1]?.getAttribute('type')).toBe('button');
    expect(controls[1]?.getAttribute('aria-label')).toBe('Mostrar proyecto siguiente');
    expect(controls[1]?.disabled).toBeFalse();
  });

  it('should render the verified desktop and Android project details and public repositories', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const projectCards = Array.from(compiled.querySelectorAll<HTMLElement>('.project-card'));
    const chromaColorCard = projectCards[0];
    const runbookCard = projectCards[1];
    const inventoryCard = projectCards[2];
    const doneDayCard = projectCards[3];
    const domoticaCard = projectCards[4];

    expect(projectCards.length).toBe(5);
    expect(compiled.textContent).not.toContain('FinanzasApp');
    expect(
      projectCards.every(
        (card) =>
          card.querySelector('.project-detail')?.textContent?.includes('Rol') &&
          card.querySelector('.project-link-pill')?.textContent?.includes('Ver código')
      )
    ).toBeTrue();

    expect(chromaColorCard?.querySelector('.card-title')?.textContent).toContain('ChromaColor');
    expect(chromaColorCard?.textContent).toContain('Estudio interactivo de colorimetría OKLCH');
    expect(chromaColorCard?.textContent).toContain('Angular 22');
    expect(chromaColorCard?.textContent).toContain('Tailwind CSS v4');
    expect(chromaColorCard?.textContent).toContain('Gemini AI');
    expect(chromaColorCard?.textContent).toContain('Netlify Functions');
    expect(
      chromaColorCard
        ?.querySelector('a[aria-label="Ver repositorio de ChromaColor en GitHub"]')
        ?.getAttribute('href')
    ).toBe('https://github.com/juankasobe/ChromaColor');
    expect(
      chromaColorCard
        ?.querySelector('a[aria-label="Abrir aplicación ChromaColor en vivo"]')
        ?.getAttribute('href')
    ).toBe('https://chromacolor-vbmt.netlify.app');
    const chromaColorImages = Array.from(
      chromaColorCard?.querySelectorAll<HTMLImageElement>('.project-gallery img') ?? []
    );
    expect(chromaColorImages.map((image) => image.getAttribute('src'))).toEqual([
      'ChromaColor/ChromaColor1.webp',
      'ChromaColor/ChromaColor2.webp',
      'ChromaColor/ChromaColor3.webp',
    ]);
    expect(chromaColorImages.map((image) => image.getAttribute('alt'))).toEqual([
      'Estudio ChromaColor con vista previa en vivo, resumen de armonía cromática y barra flotante de acciones',
      'Panel inspector de ChromaColor con motor OKLCH y auditoría de contraste WCAG 2.1 en tiempo real',
      'Modal de exportación de ChromaColor en modo oscuro con variables CSS OKLCH y opciones para Tailwind v4',
    ]);

    expect(runbookCard?.querySelector('.card-title')?.textContent).toContain('Runbook');
    expect(runbookCard?.textContent).toContain('Base de conocimiento operativa de TI y Odoo');
    expect(runbookCard?.textContent).toContain('generación de borradores con IA');
    expect(runbookCard?.textContent).toContain('Angular 19');
    expect(runbookCard?.textContent).toContain('Firebase Firestore');
    expect(runbookCard?.textContent).toContain('Firebase Auth');
    expect(runbookCard?.textContent).toContain('Gemini AI');
    expect(runbookCard?.textContent).toContain('Netlify Functions');
    expect(runbookCard?.textContent).toContain('Netlify');
    expect(runbookCard?.textContent).toContain(
      'Generador de guías con Gemini AI vía Netlify Functions'
    );
    expect(
      runbookCard
        ?.querySelector('a[aria-label="Ver repositorio de Runbook en GitHub"]')
        ?.getAttribute('href')
    ).toBe('https://github.com/juankasobe/runbook');
    expect(
      runbookCard
        ?.querySelector('a[aria-label="Abrir aplicación Runbook en vivo"]')
        ?.getAttribute('href')
    ).toBe('https://runbook-notes.netlify.app');
    const runbookImages = Array.from(
      runbookCard?.querySelectorAll<HTMLImageElement>('.project-gallery img') ?? []
    );
    expect(runbookImages.map((image) => image.getAttribute('src'))).toEqual([
      'Runbook/Runbook1.webp',
      'Runbook/Runbook2.webp',
      'Runbook/Runbook3.webp',
    ]);
    expect(runbookImages.map((image) => image.getAttribute('alt'))).toEqual([
      'Catálogo público de Runbook con búsqueda, filtros por sección y guías operativas',
      'Vista de detalle de Runbook con síntoma, causa raíz, pasos y bloque de comandos',
      'Panel Admin Studio de Runbook en modo demo local para gestionar guías y borradores',
    ]);

    expect(inventoryCard?.querySelector('.card-title')?.textContent).toContain('Control Inventario');
    expect(inventoryCard?.textContent).toContain('gestión de productos, ajustes de stock');
    expect(inventoryCard?.textContent).toContain('Angular 19');
    expect(inventoryCard?.textContent).toContain('Electron');
    expect(inventoryCard?.textContent).toContain('Firebase Firestore');
    expect(
      inventoryCard
        ?.querySelector('a[aria-label="Ver repositorio de Control Inventario en GitHub"]')
        ?.getAttribute('href')
    ).toBe('https://github.com/juankasobe/Control_Inventario');
    const inventoryImages = Array.from(
      inventoryCard?.querySelectorAll<HTMLImageElement>('.project-gallery img') ?? []
    );
    expect(inventoryImages.map((image) => image.getAttribute('src'))).toEqual([
      'ControlInventario/ControlInventario1.webp',
      'ControlInventario/ControlInventario2.webp',
      'ControlInventario/ControlInventario3.webp',
    ]);
    expect(inventoryImages.map((image) => image.getAttribute('alt'))).toEqual([
      'Listado principal de Control Inventario con búsqueda, stock actual y paginación',
      'Panel de ajuste de stock en Control Inventario con factura, fecha y tipo de operación',
      'Formulario de Control Inventario para registrar nuevos productos',
    ]);

    expect(doneDayCard?.querySelector('.card-title')?.textContent).toContain('DoneDay');
    expect(doneDayCard?.textContent).toContain('Gestor local de tareas');
    expect(doneDayCard?.textContent).toContain('Progreso visible, prioridades y fechas límite');
    expect(doneDayCard?.textContent).toContain('Marcado de tareas completadas y filtros por fecha');
    expect(doneDayCard?.textContent).toContain('Capacitor');
    expect(doneDayCard?.textContent).toContain('SQLite');
    expect(
      doneDayCard
        ?.querySelector('a[aria-label="Ver repositorio de DoneDay en GitHub"]')
        ?.getAttribute('href')
    ).toBe('https://github.com/juankasobe/ToDoApp');
    const doneDayImages = Array.from(
      doneDayCard?.querySelectorAll<HTMLImageElement>('.project-gallery img') ?? []
    );
    expect(doneDayImages.map((image) => image.getAttribute('src'))).toEqual([
      'DoneDay/DoneDay1.webp',
      'DoneDay/DoneDay2.webp',
      'DoneDay/DoneDay3.webp',
      'DoneDay/DoneDay4.webp',
    ]);
    expect(doneDayImages.map((image) => image.getAttribute('alt'))).toEqual([
      'Pantalla principal de DoneDay con progreso y tareas pendientes',
      'Formulario de DoneDay para crear una tarea con categoría y prioridad',
      'Vista de categorías de DoneDay para organizar las tareas',
      'Menú lateral de DoneDay con accesos a tareas y categorías',
    ]);

    expect(domoticaCard?.querySelector('.card-title')?.textContent).toContain('App de domótica');
  });

  it('should expose each project screenshot as an accessible image button', () => {
    const { compiled } = renderPortfolio();
    const imageButtons = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.project-image-button')
    );

    expect(imageButtons.length).toBe(14);
    expect(imageButtons[0]?.type).toBe('button');
    expect(imageButtons[0]?.getAttribute('aria-label')).toContain(
      'Abrir imagen 1 de 3 de ChromaColor'
    );
    expect(imageButtons[3]?.getAttribute('aria-label')).toContain(
      'Abrir imagen 1 de 3 de Runbook'
    );
    expect(imageButtons[6]?.getAttribute('aria-label')).toContain(
      'Abrir imagen 1 de 3 de Control Inventario'
    );
    expect(imageButtons[9]?.getAttribute('aria-label')).toContain(
      'Abrir imagen 1 de 4 de DoneDay'
    );
    expect(imageButtons[13]?.getAttribute('aria-label')).toContain(
      'Abrir imagen 1 de 1 de App de domótica'
    );
  });

  it('should open the selected screenshot with project and image context', () => {
    const { fixture, compiled } = renderPortfolio();
    const imageButton = compiled.querySelector<HTMLButtonElement>(
      '.project-image-button[aria-label^="Abrir imagen 2 de 4 de DoneDay"]'
    );

    imageButton?.click();
    fixture.detectChanges();

    const dialog = compiled.querySelector<HTMLDialogElement>('dialog.lightbox-dialog');
    const image = dialog?.querySelector<HTMLImageElement>('.lightbox-image');

    expect(dialog).not.toBeNull();
    expect(dialog?.open).toBeTrue();
    expect(dialog?.matches(':modal')).toBeTrue();
    expect(dialog?.getAttribute('closedby')).toBe('any');
    expect(dialog?.hasAttribute('role')).toBeFalse();
    expect(dialog?.hasAttribute('aria-modal')).toBeFalse();
    expect(dialog?.textContent).toContain('DoneDay');
    expect(dialog?.textContent).toContain('Imagen 2 de 4');
    expect(image?.getAttribute('src')).toBe('DoneDay/DoneDay2.webp');
    expect(image?.getAttribute('alt')).toBe(
      'Formulario de DoneDay para crear una tarea con categoría y prioridad'
    );
  });

  it('should navigate images within the active project and disable boundary controls', () => {
    const { fixture, compiled } = renderPortfolio();
    const imageButton = compiled.querySelector<HTMLButtonElement>(
      '.project-image-button[aria-label^="Abrir imagen 1 de 4 de DoneDay"]'
    );

    imageButton?.click();
    fixture.detectChanges();

    const dialog = compiled.querySelector<HTMLDialogElement>('dialog.lightbox-dialog');
    const image = dialog?.querySelector<HTMLImageElement>('.lightbox-image');
    const previousButton = dialog?.querySelector<HTMLButtonElement>(
      '.lightbox-arrow[aria-label="Mostrar imagen anterior de DoneDay"]'
    );
    const nextButton = dialog?.querySelector<HTMLButtonElement>(
      '.lightbox-arrow[aria-label="Mostrar imagen siguiente de DoneDay"]'
    );

    expect(previousButton?.disabled).toBeTrue();
    expect(nextButton?.disabled).toBeFalse();
    nextButton?.click();
    fixture.detectChanges();
    expect(image?.getAttribute('src')).toBe('DoneDay/DoneDay2.webp');

    dialog?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expect(image?.getAttribute('src')).toBe('DoneDay/DoneDay3.webp');

    dialog?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    fixture.detectChanges();
    expect(image?.getAttribute('src')).toBe('DoneDay/DoneDay2.webp');
  });

  it('should close the lightbox from its dialog close button and restore focus to its trigger', async () => {
    const { fixture, compiled } = renderPortfolio();
    const imageButton = compiled.querySelector<HTMLButtonElement>(
      '.project-image-button[aria-label^="Abrir imagen 1 de 1 de App de domótica"]'
    );

    imageButton?.focus();
    imageButton?.click();
    fixture.detectChanges();

    const dialog = compiled.querySelector<HTMLDialogElement>('dialog.lightbox-dialog');
    const closeButton = dialog?.querySelector<HTMLButtonElement>('.lightbox-close');
    const closed = waitForDialogClose(dialog!);

    closeButton?.click();
    await closed;
    fixture.detectChanges();

    expect(dialog?.open).toBeFalse();
    expect(dialog?.returnValue).toBe('');
    expect(dialog?.querySelector('.lightbox-image')).toBeNull();
    expect(document.activeElement).toBe(imageButton);
  });

  it('should reset lightbox state when closed via native dialog.close()', async () => {
    const { fixture, compiled } = renderPortfolio();
    const imageButton = compiled.querySelector<HTMLButtonElement>(
      '.project-image-button[aria-label^="Abrir imagen 1 de 1 de App de domótica"]'
    );

    imageButton?.click();
    fixture.detectChanges();

    const dialog = compiled.querySelector<HTMLDialogElement>('dialog.lightbox-dialog');
    expect(dialog?.open).toBeTrue();
    expect(dialog?.querySelector('.lightbox-image')).not.toBeNull();

    const closed = waitForDialogClose(dialog!);
    dialog?.close('dismissed');
    await closed;
    fixture.detectChanges();

    expect(dialog?.open).toBeFalse();
    expect(dialog?.returnValue).toBe('');
    expect(dialog?.querySelector('.lightbox-image')).toBeNull();
  });

  it('should render contact information and essential links without email CTAs', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const contact = compiled.querySelector('#contacto') as HTMLElement | null;
    const mailtoLinks = compiled.querySelectorAll('a[href^="mailto:"]');
    const emailText = contact?.querySelector('.contact-email');
    const linkedinLink = contact?.querySelector(
      'a[aria-label="Ver perfil de Juan Carlos Soberón en LinkedIn"]'
    ) as HTMLAnchorElement | null;
    const githubLink = contact?.querySelector(
      'a[aria-label="Ver perfil de Juan Carlos Soberón en GitHub"]'
    ) as HTMLAnchorElement | null;
    const contactCvLink = contact?.querySelector(
      'a[download="CV_Juan_Soberon.pdf"]'
    ) as HTMLAnchorElement | null;

    expect(contact?.textContent).toContain('Conversemos sobre tu próxima interfaz web o móvil');
    expect(contact?.textContent).toContain('necesitas');
    expect(contact?.textContent).toContain('puedes');
    expect(contact?.textContent).not.toContain('necesitás');
    expect(contact?.textContent).not.toContain('podés');
    expect(contact?.textContent).not.toContain('Escribirme por correo');
    expect(emailText?.textContent).toContain('juanka5200@outlook.com');
    expect(mailtoLinks.length).toBe(0);
    expect(linkedinLink?.getAttribute('href')).toBe(
      'https://www.linkedin.com/in/juan-sober%C3%B3n-573446277'
    );
    expect(githubLink?.getAttribute('href')).toBe('https://github.com/juankasobe');
    expect(contactCvLink?.getAttribute('href')).toBe('CV_Juan_Soberon.pdf');
  });

  it('should render footer ownership and essential links', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const footer = compiled.querySelector('footer') as HTMLElement | null;
    const currentYear = new Date().getFullYear().toString();
    const footerLinks = Array.from(
      footer?.querySelectorAll('a') ?? []
    ) as HTMLAnchorElement[];

    expect(footer?.textContent).toContain(currentYear);
    expect(footer?.textContent).toContain('Juan Carlos Soberón');
    expect(footer?.textContent).toContain('Desarrollo web y móvil');
    expect(footerLinks.map((link) => link.getAttribute('href'))).toEqual([
      '#home',
      'https://www.linkedin.com/in/juan-sober%C3%B3n-573446277',
      'https://github.com/juankasobe',
      'CV_Juan_Soberon.pdf',
    ]);
    expect(footerLinks[3]?.getAttribute('download')).toBe('CV_Juan_Soberon.pdf');
  });

  it('should not render mailto links anywhere in the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('a[href^="mailto:"]').length).toBe(0);
    expect(compiled.textContent).toContain('juanka5200@outlook.com');
  });

  it('should optimize hero LCP priority, navbar avatar, and intrinsic image dimensions', () => {
    const { compiled } = renderPortfolio();
    const heroPhoto = compiled.querySelector<HTMLImageElement>('img.imgPersonal');
    const navbarAvatar = compiled.querySelector<HTMLImageElement>('img.icoSelfie');
    const allImages = Array.from(compiled.querySelectorAll<HTMLImageElement>('img'));
    const belowFoldImages = Array.from(
      compiled.querySelectorAll<HTMLImageElement>('.skills-list img, .project-gallery img')
    );

    expect(heroPhoto?.getAttribute('src')).toBe('selfie2.webp');
    expect(heroPhoto?.getAttribute('fetchpriority')).toBe('high');
    expect(heroPhoto?.getAttribute('loading')).toBeNull();
    expect(heroPhoto?.getAttribute('width')).toBe('666');
    expect(heroPhoto?.getAttribute('height')).toBe('712');

    expect(navbarAvatar?.getAttribute('src')).toBe('selfie-avatar.webp');
    expect(navbarAvatar?.getAttribute('width')).toBe('34');
    expect(navbarAvatar?.getAttribute('height')).toBe('34');

    expect(allImages.length).toBeGreaterThan(0);
    expect(
      allImages.every(
        (img) => Boolean(img.getAttribute('width')) && Boolean(img.getAttribute('height'))
      )
    ).toBeTrue();

    expect(belowFoldImages.length).toBeGreaterThan(0);
    expect(
      belowFoldImages.every(
        (img) =>
          img.getAttribute('loading') === 'lazy' && img.getAttribute('fetchpriority') !== 'low'
      )
    ).toBeTrue();
  });

  it('should preserve accessible landmarks, sequential headings, skip link, and safe external links', () => {
    const { compiled } = renderPortfolio();
    const skipLink = compiled.querySelector<HTMLAnchorElement>('header > a.skip-link');
    const main = compiled.querySelector<HTMLElement>('main#main-content');
    const navs = Array.from(compiled.querySelectorAll<HTMLElement>('nav'));
    const headings = Array.from(
      compiled.querySelectorAll<HTMLElement>('main h1, main h2, main h3, main h4, main h5, main h6')
    );
    const headingLevels = headings.map((heading) => Number(heading.tagName.slice(1)));
    const heroSocialLinks = Array.from(
      compiled.querySelectorAll<HTMLAnchorElement>('.hero-actions .social-link')
    );
    const externalLinks = Array.from(
      compiled.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')
    );

    expect(skipLink?.getAttribute('href')).toBe('#main-content');
    expect(main).not.toBeNull();
    expect(navs.map((nav) => nav.getAttribute('aria-label'))).toEqual([
      'Principal',
      'Enlaces esenciales del pie de página',
    ]);

    expect(headingLevels.filter((level) => level === 1).length).toBe(1);
    expect(headingLevels.some((level) => level >= 5)).toBeFalse();
    for (let i = 1; i < headingLevels.length; i++) {
      expect(headingLevels[i]).toBeLessThanOrEqual(headingLevels[i - 1] + 1);
    }

    expect(heroSocialLinks.length).toBe(2);
    expect(
      heroSocialLinks.every(
        (link) =>
          Boolean(link.getAttribute('aria-label')) &&
          link.querySelector('i')?.getAttribute('aria-hidden') === 'true'
      )
    ).toBeTrue();

    expect(externalLinks.length).toBeGreaterThan(0);
    expect(
      externalLinks.every((link) => link.getAttribute('rel') === 'noopener noreferrer')
    ).toBeTrue();

    expect(compiled.querySelector('#experiencia')?.textContent).toContain(
      'dentro de Incomis, empresa de tecnología'
    );
  });

  it('should render the hero ambient video with poster, pause control, and scroll progress indicator', () => {
    const { fixture, compiled } = renderPortfolio();
    const scrollProgress = compiled.querySelector<HTMLElement>('.scroll-progress');
    const heroVideo = compiled.querySelector<HTMLVideoElement>('#home .hero-ambient video');
    const motionToggle = compiled.querySelector<HTMLButtonElement>('#home .motion-toggle');

    expect(scrollProgress?.getAttribute('aria-hidden')).toBe('true');
    expect(heroVideo).not.toBeNull();
    expect(heroVideo?.getAttribute('loading')).toBeNull();
    expect(heroVideo?.getAttribute('width')).toBe('1280');
    expect(heroVideo?.getAttribute('height')).toBe('720');
    expect(heroVideo?.getAttribute('poster')).toBe('motion/hero-poster.webp');
    expect(heroVideo?.muted).toBeTrue();
    expect(heroVideo?.loop).toBeTrue();
    expect(heroVideo?.playsInline).toBeTrue();

    expect(motionToggle?.textContent).toContain('Pausar fondo');
    motionToggle?.click();
    fixture.detectChanges();
    expect(motionToggle?.textContent).toContain('Reproducir fondo');
  });

  it('should copy the contact email via button without mailto links', async () => {
    const { fixture, compiled } = renderPortfolio();
    const originalDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    const writeTextSpy = jasmine.createSpy('writeText').and.resolveTo();

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextSpy },
    });

    try {
      const copyButton = compiled.querySelector<HTMLButtonElement>('#contacto .copy-email-btn');
      const status = compiled.querySelector<HTMLElement>('#contacto .copy-status');

      expect(copyButton).not.toBeNull();
      copyButton?.click();
      await Promise.resolve();
      fixture.detectChanges();

      expect(writeTextSpy).toHaveBeenCalledOnceWith('juanka5200@outlook.com');
      expect(status?.textContent?.trim()).toBe('Correo copiado');
      expect(compiled.querySelectorAll('a[href^="mailto:"]').length).toBe(0);
    } finally {
      if (originalDescriptor) {
        Object.defineProperty(navigator, 'clipboard', originalDescriptor);
      }
    }
  });
});
