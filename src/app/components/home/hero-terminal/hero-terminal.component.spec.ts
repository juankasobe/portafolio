import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeroTerminalComponent } from './hero-terminal.component';

describe('HeroTerminalComponent', () => {
  let fixture: ComponentFixture<HeroTerminalComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroTerminalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroTerminalComponent);
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('renders initial boot output without heading tags', () => {
    expect(compiled.querySelector('.terminal-output')?.textContent).toContain(
      'Juan Carlos Soberón'
    );
    expect(compiled.querySelectorAll('h1, h2, h3, h4, h5, h6').length).toBe(0);
  });

  it('executes quick command chips and avoids mailto links', () => {
    const buttons = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.terminal-cmd-chip')
    );
    const stackBtn = buttons.find((btn) => btn.textContent?.trim() === 'stack')!;
    const projectsBtn = buttons.find((btn) => btn.textContent?.trim() === 'proyectos')!;
    const contactBtn = buttons.find((btn) => btn.textContent?.trim() === 'contacto')!;
    const clearBtn = buttons.find((btn) => btn.textContent?.trim() === 'clear')!;

    stackBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.terminal-output')?.textContent).toContain('Angular');

    projectsBtn.click();
    fixture.detectChanges();
    expect(
      compiled.querySelector('a.terminal-inline-link[href="#proyectos"]')
    ).not.toBeNull();

    contactBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.terminal-output')?.textContent).toContain(
      'juanka5200@outlook.com'
    );
    expect(
      compiled.querySelector('a.terminal-inline-link[href="#contacto"]')
    ).not.toBeNull();
    expect(compiled.querySelectorAll('a[href^="mailto:"]').length).toBe(0);

    clearBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.terminal-output')?.textContent).toContain(
      'Terminal limpia'
    );
  });

  it('submits typed commands including help, cv, and unknown commands', () => {
    const input = compiled.querySelector<HTMLInputElement>('#hero-terminal-input')!;
    const form = compiled.querySelector<HTMLFormElement>('form.terminal-prompt')!;

    input.value = 'help';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(input.value).toBe('');
    expect(compiled.querySelector('.terminal-output')?.textContent).toContain(
      'Comandos disponibles'
    );

    input.value = 'cv';
    input.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(
      compiled.querySelector('a.terminal-inline-link[download="CV_Juan_Soberon.pdf"]')
    ).not.toBeNull();

    input.value = 'desconocido';
    input.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(compiled.querySelector('.terminal-response.is-error')?.textContent).toContain(
      'Comando no reconocido'
    );
  });
});
