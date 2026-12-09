import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let fixture: ComponentFixture<ProjectsComponent>;
  let component: ProjectsComponent;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('initializes with the previous button disabled and the next button enabled', () => {
    const [prevButton, nextButton] = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.carousel-arrow')
    );

    expect(prevButton?.disabled).toBeTrue();
    expect(nextButton?.disabled).toBeFalse();
  });

  it('navigates slides via arrow buttons and moveProject while calling scrollIntoView', () => {
    const slides = Array.from(compiled.querySelectorAll<HTMLElement>('.project-slide'));
    const scrollSpies = slides.map((slide) => spyOn(slide, 'scrollIntoView'));
    const [prevButton, nextButton] = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.carousel-arrow')
    );

    nextButton.click();
    fixture.detectChanges();

    expect(scrollSpies[1]).toHaveBeenCalledTimes(1);
    expect(prevButton.disabled).toBeFalse();

    component.moveProject(-1);
    fixture.detectChanges();

    expect(scrollSpies[0]).toHaveBeenCalledTimes(1);
    expect(prevButton.disabled).toBeTrue();
  });

  it('navigates slides on ArrowRight/ArrowLeft keydown and ignores other keys', () => {
    const carousel = compiled.querySelector<HTMLElement>('.projects-carousel')!;
    const slides = Array.from(compiled.querySelectorAll<HTMLElement>('.project-slide'));
    const scrollSpies = slides.map((slide) => spyOn(slide, 'scrollIntoView'));

    carousel.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    fixture.detectChanges();
    expect(scrollSpies.every((spy) => spy.calls.count() === 0)).toBeTrue();

    carousel.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expect(scrollSpies[1]).toHaveBeenCalledTimes(1);

    carousel.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    fixture.detectChanges();
    expect(scrollSpies[0]).toHaveBeenCalledTimes(1);
  });

  it('updates boundary state when scroll reaches the end and returns to the start', () => {
    const carousel = compiled.querySelector<HTMLElement>('.projects-carousel')!;
    const slides = Array.from(compiled.querySelectorAll<HTMLElement>('.project-slide'));
    const [prevButton, nextButton] = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.carousel-arrow')
    );

    let scrollLeftValue = 600;
    Object.defineProperty(carousel, 'scrollWidth', { configurable: true, value: 1200 });
    Object.defineProperty(carousel, 'clientWidth', { configurable: true, value: 600 });
    Object.defineProperty(carousel, 'scrollLeft', {
      configurable: true,
      get: () => scrollLeftValue,
    });
    spyOn(carousel, 'getBoundingClientRect').and.returnValue({ left: 0 } as DOMRect);
    slides.forEach((slide, index) => {
      spyOn(slide, 'getBoundingClientRect').and.returnValue({
        left: (index - (slides.length - 1)) * 400,
      } as DOMRect);
    });

    component.updateCurrentProject();
    fixture.detectChanges();

    expect(nextButton.disabled).toBeTrue();
    expect(prevButton.disabled).toBeFalse();

    scrollLeftValue = 0;
    component.updateCurrentProject();
    fixture.detectChanges();

    expect(prevButton.disabled).toBeTrue();
    expect(nextButton.disabled).toBeFalse();
  });

  it('renders lazy ambient videos and toggles project background playback', () => {
    const videos = Array.from(
      compiled.querySelectorAll<HTMLVideoElement>('.project-ambient-video')
    );
    const toggleButton = compiled.querySelector<HTMLButtonElement>('.motion-toggle')!;

    expect(videos.length).toBe(5);
    expect(
      videos.every(
        (video) =>
          video.getAttribute('loading') === 'lazy' &&
          video.getAttribute('width') === '1280' &&
          video.getAttribute('height') === '720' &&
          Boolean(video.getAttribute('poster')?.endsWith('.webp')) &&
          video.muted &&
          video.loop &&
          video.playsInline
      )
    ).toBeTrue();

    expect(toggleButton.textContent).toContain('Pausar fondos');
    toggleButton.click();
    fixture.detectChanges();
    expect(toggleButton.textContent).toContain('Reproducir fondos');

    toggleButton.click();
    fixture.detectChanges();
    expect(toggleButton.textContent).toContain('Pausar fondos');
  });
});
