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

      this.ngZone.runOutsideAngular(() => {
        window.addEventListener('scroll', onScroll, { passive: true });
      });

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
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

  public onClick(elementId: string, event?: Event): void {
    event?.preventDefault();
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
