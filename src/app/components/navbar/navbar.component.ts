import { ViewportScroller } from '@angular/common';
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
} from '@angular/core';
import { navbarContent } from '../../content/portfolio-content';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  protected readonly navbar = navbarContent;
  protected readonly navbarVisible = signal(true);
  protected readonly activeSection = signal('home');

  private readonly viewportScroller = inject(ViewportScroller);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly navElement = viewChild<ElementRef<HTMLElement>>('navElement');
  private readonly menuOpenState = signal(false);
  private lastScrollTop = 0;

  constructor() {
    afterNextRender(() => {
      if (typeof window === 'undefined') {
        return;
      }

      let rafId = 0;

      const onScroll = (): void => {
        if (rafId !== 0) {
          return;
        }

        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          this.syncVisibilityForScroll(window.scrollY);
        });
      };

      let sectionObserver: IntersectionObserver | undefined;

      this.ngZone.runOutsideAngular(() => {
        window.addEventListener('scroll', onScroll, { passive: true });

        if (typeof IntersectionObserver !== 'undefined') {
          const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
          if (sections.length > 0) {
            sectionObserver = new IntersectionObserver(
              (entries) => {
                const visibleEntry = entries.find((entry) => entry.isIntersecting);
                const targetId = visibleEntry?.target.id;
                if (targetId && targetId !== this.activeSection()) {
                  this.ngZone.run(() => this.activeSection.set(targetId));
                }
              },
              { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
            );
            sections.forEach((section) => sectionObserver?.observe(section));
          }
        }
      });

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        sectionObserver?.disconnect();
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
        }
      });
    });
  }

  public get menuOpen(): boolean {
    return this.menuOpenState();
  }

  public set menuOpen(value: boolean) {
    this.menuOpenState.set(value);
    if (value) {
      this.navbarVisible.set(true);
    }
  }

  public setActiveSection(sectionId: string): void {
    this.activeSection.set(sectionId);
  }

  public onClick(elementId: string, event?: Event): void {
    event?.preventDefault();
    this.activeSection.set(elementId);
    this.viewportScroller.scrollToAnchor(elementId);
    this.menuOpenState.set(false);
  }

  public toggleMenu(): void {
    this.menuOpen = !this.menuOpenState();
  }

  public syncVisibilityForScroll(scrollY: number): void {
    const currentScrollTop = Math.max(0, scrollY);
    const navEl = this.navElement()?.nativeElement;
    const hasFocusWithin =
      typeof document !== 'undefined' && Boolean(navEl?.contains(document.activeElement));

    const nextVisible =
      this.menuOpenState() ||
      currentScrollTop <= 16 ||
      hasFocusWithin ||
      currentScrollTop <= this.lastScrollTop;

    this.lastScrollTop = currentScrollTop;

    if (nextVisible !== this.navbarVisible()) {
      this.ngZone.run(() => this.navbarVisible.set(nextVisible));
    }
  }

  protected onFocusIn(): void {
    if (!this.navbarVisible()) {
      this.navbarVisible.set(true);
    }
  }
}
