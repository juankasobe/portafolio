import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let fixture: ComponentFixture<ProjectsComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('renders all 5 projects in the Bento grid with the Todos filter active by default', () => {
    const grid = compiled.querySelector<HTMLElement>('ol.projects-bento-grid');
    const items = Array.from(compiled.querySelectorAll<HTMLElement>('.project-bento-item'));
    const filterButtons = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.projects-filters .filter-chip')
    );

    expect(grid).not.toBeNull();
    expect(grid?.classList.contains('is-filtered')).toBeFalse();
    expect(items.length).toBe(5);
    expect(filterButtons.map((btn) => btn.textContent?.trim())).toEqual([
      'Todos',
      'Web',
      'Escritorio',
      'Móvil',
    ]);
    expect(filterButtons[0]?.getAttribute('aria-pressed')).toBe('true');
    expect(filterButtons.slice(1).every((btn) => btn.getAttribute('aria-pressed') === 'false')).toBeTrue();
  });

  it('filters projects by category and updates aria-pressed state', () => {
    const grid = compiled.querySelector<HTMLElement>('ol.projects-bento-grid')!;
    const [allBtn, webBtn, desktopBtn, mobileBtn] = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.projects-filters .filter-chip')
    );

    webBtn.click();
    fixture.detectChanges();
    expect(grid.classList.contains('is-filtered')).toBeTrue();
    expect(webBtn.getAttribute('aria-pressed')).toBe('true');
    expect(allBtn.getAttribute('aria-pressed')).toBe('false');
    expect(
      Array.from(compiled.querySelectorAll('.project-card .card-title')).map((el) =>
        el.textContent?.trim()
      )
    ).toEqual(['ChromaColor', 'Runbook']);

    desktopBtn.click();
    fixture.detectChanges();
    expect(desktopBtn.getAttribute('aria-pressed')).toBe('true');
    expect(
      Array.from(compiled.querySelectorAll('.project-card .card-title')).map((el) =>
        el.textContent?.trim()
      )
    ).toEqual(['Control Inventario']);

    mobileBtn.click();
    fixture.detectChanges();
    expect(mobileBtn.getAttribute('aria-pressed')).toBe('true');
    expect(
      Array.from(compiled.querySelectorAll('.project-card .card-title')).map((el) =>
        el.textContent?.trim()
      )
    ).toEqual(['DoneDay', 'App de domótica']);

    allBtn.click();
    fixture.detectChanges();
    expect(grid.classList.contains('is-filtered')).toBeFalse();
    expect(compiled.querySelectorAll('.project-card').length).toBe(5);
  });

  it('renders project descriptions without ambient videos or pause controls', () => {
    const cards = Array.from(compiled.querySelectorAll<HTMLElement>('.project-card'));

    expect(compiled.querySelectorAll('video').length).toBe(0);
    expect(compiled.querySelectorAll('.motion-toggle').length).toBe(0);
    expect(cards.length).toBe(5);
    expect(
      cards.every(
        (card) =>
          Boolean(card.querySelector('.card-title')?.textContent?.trim()) &&
          Boolean(card.querySelector('.project-summary')?.textContent?.trim()) &&
          Boolean(card.querySelector('.card-text')?.textContent?.trim()) &&
          Boolean(card.querySelector('.project-detail')?.textContent?.trim())
      )
    ).toBeTrue();
    expect(cards[4]?.querySelector('.card-title')?.textContent).toContain('App de domótica');
    expect(cards[4]?.querySelector('.card-text')?.textContent).toContain(
      'administrar luces del hogar'
    );
  });
});
