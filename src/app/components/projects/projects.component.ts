import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { projectsContent } from '../../content/portfolio-content';
import { AmbientVideoDirective } from '../../shared/ambient-video.directive';
import { ProjectLightboxComponent } from './project-lightbox/project-lightbox.component';

@Component({
  selector: 'app-projects',
  imports: [ProjectLightboxComponent, AmbientVideoDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  protected readonly projects = projectsContent;
  protected readonly currentProjectIndex = signal(0);
  protected readonly carouselAtEnd = signal(false);
  protected readonly ambientPaused = signal(false);

  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly projectsCarousel = viewChild<ElementRef<HTMLElement>>('projectsCarousel');
  private readonly projectSlides = viewChildren<ElementRef<HTMLElement>>('projectSlide');

  constructor() {
    afterNextRender(() => {
      this.updateCurrentProject();

      const carousel = this.projectsCarousel()?.nativeElement;
      if (!carousel || typeof window === 'undefined') {
        return;
      }

      let rafId = 0;

      const scheduleSync = (): void => {
        if (rafId !== 0) {
          return;
        }

        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          this.updateCurrentProject();
        });
      };

      this.ngZone.runOutsideAngular(() => {
        carousel.addEventListener('scroll', scheduleSync, { passive: true });
        window.addEventListener('resize', scheduleSync, { passive: true });
      });

      this.destroyRef.onDestroy(() => {
        carousel.removeEventListener('scroll', scheduleSync);
        window.removeEventListener('resize', scheduleSync);
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
        }
      });
    });
  }

  public toggleAmbientMotion(): void {
    this.ambientPaused.update((paused) => !paused);
  }

  public moveProject(direction: -1 | 1): void {
    const currentIndex = this.currentProjectIndex();
    if ((direction === -1 && currentIndex === 0) ||
      (direction === 1 && this.carouselAtEnd())) {
      return;
    }

    const targetIndex = currentIndex + direction;
    if (targetIndex < 0 || targetIndex >= this.projects.items.length) {
      return;
    }

    const targetSlide = this.projectSlides()[targetIndex]?.nativeElement;
    if (!targetSlide) {
      return;
    }

    this.currentProjectIndex.set(targetIndex);
    targetSlide.scrollIntoView({
      behavior: this.prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'start',
    });
  }

  public onCarouselKeydown(event: KeyboardEvent): void {
    let direction: -1 | 1 | undefined;

    if (event.key === 'ArrowLeft') {
      direction = -1;
    } else if (event.key === 'ArrowRight') {
      direction = 1;
    }

    if (direction === undefined) {
      return;
    }

    event.preventDefault();
    this.moveProject(direction);
  }

  public updateCurrentProject(): void {
    const carousel = this.projectsCarousel()?.nativeElement;
    const slides = this.projectSlides();

    if (!carousel || slides.length === 0) {
      return;
    }

    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    const nextAtEnd = maxScroll > 0 && carousel.scrollLeft >= maxScroll - 1;
    let nextIndex = 0;

    if (carousel.scrollLeft > 1) {
      const carouselLeft = carousel.getBoundingClientRect().left;
      let nearestDistance = Number.POSITIVE_INFINITY;

      slides.forEach((slide, index) => {
        const distance = Math.abs(
          slide.nativeElement.getBoundingClientRect().left - carouselLeft
        );

        if (distance < nearestDistance) {
          nearestDistance = distance;
          nextIndex = index;
        }
      });
    }

    if (nextAtEnd === this.carouselAtEnd() && nextIndex === this.currentProjectIndex()) {
      return;
    }

    this.ngZone.run(() => {
      if (nextAtEnd !== this.carouselAtEnd()) {
        this.carouselAtEnd.set(nextAtEnd);
      }
      if (nextIndex !== this.currentProjectIndex()) {
        this.currentProjectIndex.set(nextIndex);
      }
    });
  }

  private prefersReducedMotion(): boolean {
    return typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
