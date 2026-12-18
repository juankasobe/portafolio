import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import {
  contactContent,
  heroContent,
  projectsContent,
} from '../../../content/portfolio-content';

export interface TerminalLink {
  readonly label: string;
  readonly href: string;
  readonly download?: string;
}

export interface TerminalEntry {
  readonly id: number;
  readonly command?: string;
  readonly lines: readonly string[];
  readonly tone?: 'default' | 'accent' | 'error';
  readonly link?: TerminalLink;
}

@Component({
  selector: 'app-hero-terminal',
  templateUrl: './hero-terminal.component.html',
  styleUrl: './hero-terminal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroTerminalComponent {
  protected readonly quickCommands = [
    'whoami',
    'stack',
    'proyectos',
    'contacto',
    'help',
    'clear',
  ] as const;

  protected readonly commandInput = signal('');
  protected readonly lastCommand = signal<string | null>(null);
  protected readonly entries = signal<readonly TerminalEntry[]>([
    {
      id: 1,
      command: 'whoami',
      lines: [
        `${heroContent.name} · Desarrollador web y móvil (Ambato, Ecuador)`,
      ],
      tone: 'accent',
    },
  ]);

  private readonly destroyRef = inject(DestroyRef);
  private readonly terminalOutput =
    viewChild<ElementRef<HTMLElement>>('terminalOutput');
  private readonly terminalInput =
    viewChild<ElementRef<HTMLInputElement>>('terminalInput');

  private nextId = 2;
  private bootTimerId: number | undefined;
  private scrollRafId: number | undefined;

  constructor() {
    afterNextRender(() => {
      if (this.prefersReducedMotion()) {
        this.appendBootReadyEntry();
        return;
      }

      if (typeof window !== 'undefined') {
        this.bootTimerId = window.setTimeout(() => {
          this.bootTimerId = undefined;
          this.appendBootReadyEntry();
        }, 450);
      }
    });

    this.destroyRef.onDestroy(() => {
      this.clearBootTimer();
      if (
        this.scrollRafId !== undefined &&
        typeof window !== 'undefined'
      ) {
        window.cancelAnimationFrame(this.scrollRafId);
        this.scrollRafId = undefined;
      }
    });
  }

  protected onInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.commandInput.set(target?.value ?? '');
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    const inputEl = this.terminalInput()?.nativeElement;
    const raw = this.commandInput() || inputEl?.value || '';
    this.commandInput.set('');
    if (inputEl) {
      inputEl.value = '';
    }
    this.runCommand(raw);
  }

  public runCommand(rawInput: string): void {
    this.clearBootTimer();
    const trimmed = rawInput.trim();
    if (!trimmed) {
      return;
    }

    const normalized = trimmed.toLowerCase();
    this.lastCommand.set(normalized);

    if (normalized === 'clear') {
      this.entries.set([
        {
          id: this.nextId++,
          lines: [
            'Terminal limpia. Escribe "help" o elige un comando rápido.',
          ],
          tone: 'default',
        },
      ]);
      this.scrollToBottom();
      return;
    }

    const response = this.buildCommandResponse(trimmed, normalized);
    this.entries.update((current) => [...current, response]);
    this.scrollToBottom();
  }

  private appendBootReadyEntry(): void {
    this.entries.update((current) => [
      ...current,
      {
        id: this.nextId++,
        command: 'status --ready',
        lines: [`ONLINE · ${heroContent.badge}`],
        tone: 'default',
      },
    ]);
    this.scrollToBottom();
  }

  private buildCommandResponse(
    raw: string,
    normalized: string
  ): TerminalEntry {
    switch (normalized) {
      case 'whoami':
        return {
          id: this.nextId++,
          command: raw,
          lines: [
            heroContent.name,
            heroContent.headline,
            'Ubicación: Ambato, Ecuador',
          ],
          tone: 'accent',
        };
      case 'stack':
        return {
          id: this.nextId++,
          command: raw,
          lines: [
            'Frontend: Angular · Ionic · TypeScript · HTML/CSS',
            'Datos y ERP: Odoo · SQL · Firebase Firestore · SQLite',
            'Herramientas: Electron · Capacitor · Netlify Functions',
          ],
          tone: 'default',
        };
      case 'proyectos':
        return {
          id: this.nextId++,
          command: raw,
          lines: projectsContent.items.map(
            (project, index) => `0${index + 1} ${project.title} (${project.status})`
          ),
          tone: 'default',
          link: {
            label: 'Ir a Proyectos (#proyectos)',
            href: '#proyectos',
          },
        };
      case 'contacto':
        return {
          id: this.nextId++,
          command: raw,
          lines: [
            `Correo: ${contactContent.email}`,
            'Disponible para proyectos web, móviles e integraciones Odoo.',
          ],
          tone: 'accent',
          link: {
            label: 'Ir a Contacto (#contacto)',
            href: '#contacto',
          },
        };
      case 'cv':
        return {
          id: this.nextId++,
          command: raw,
          lines: ['CV actualizado listo para descarga en PDF.'],
          tone: 'accent',
          link: {
            label: 'Descargar CV (PDF)',
            href: heroContent.cv.href,
            download: heroContent.cv.download,
          },
        };
      case 'help':
        return {
          id: this.nextId++,
          command: raw,
          lines: [
            'Comandos disponibles: whoami, stack, proyectos, contacto, cv, clear',
          ],
          tone: 'default',
        };
      default:
        return {
          id: this.nextId++,
          command: raw,
          lines: [
            `Comando no reconocido: "${raw}". Escribe "help" para ver las opciones.`,
          ],
          tone: 'error',
        };
    }
  }

  private clearBootTimer(): void {
    if (this.bootTimerId !== undefined && typeof window !== 'undefined') {
      window.clearTimeout(this.bootTimerId);
      this.bootTimerId = undefined;
    }
  }

  private scrollToBottom(): void {
    const outputEl = this.terminalOutput()?.nativeElement;
    if (!outputEl || typeof window === 'undefined') {
      return;
    }

    if (this.scrollRafId !== undefined) {
      window.cancelAnimationFrame(this.scrollRafId);
    }

    this.scrollRafId = window.requestAnimationFrame(() => {
      this.scrollRafId = undefined;
      outputEl.scrollTop = outputEl.scrollHeight;
    });
  }

  private prefersReducedMotion(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }
}
