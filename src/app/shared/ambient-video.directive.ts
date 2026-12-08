import {
  DestroyRef,
  Directive,
  ElementRef,
  NgZone,
  afterNextRender,
  effect,
  inject,
  input,
} from '@angular/core';

export const LOOP_FADE_OUT_SECONDS = 1.2;
export const LOOP_FADE_IN_SECONDS = 0.25;

/** Computes smoothstep opacity (0..1) near the loop seam so Frame 0 crossfades seamlessly. */
export function computeLoopFadeOpacity(currentTime: number, duration: number): number {
  if (!Number.isFinite(duration) || duration <= LOOP_FADE_OUT_SECONDS + LOOP_FADE_IN_SECONDS) {
    return 1;
  }

  const remaining = duration - currentTime;
  if (remaining <= LOOP_FADE_OUT_SECONDS) {
    const t = Math.min(1, Math.max(0, remaining / LOOP_FADE_OUT_SECONDS));
    return t * t * (3 - 2 * t);
  }

  if (currentTime < LOOP_FADE_IN_SECONDS) {
    const t = Math.min(1, Math.max(0, currentTime / LOOP_FADE_IN_SECONDS));
    return t * t * (3 - 2 * t);
  }

  return 1;
}

@Directive({
  selector: 'video[appAmbientVideo]',
})
export class AmbientVideoDirective {
  public readonly ambientSrc = input.required<string>({ alias: 'appAmbientVideo' });
  public readonly ambientLazy = input<boolean>(true);
  public readonly ambientPaused = input<boolean>(false);

  private readonly elementRef = inject<ElementRef<HTMLVideoElement>>(ElementRef);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  private isIntersecting = false;
  private prefersReducedMotion = false;
  private isHydrated = false;
  private rafId = 0;

  constructor() {
    effect(() => {
      this.ambientPaused();
      this.ambientSrc();
      this.syncPlayback();
    });

    afterNextRender(() => {
      if (typeof window === 'undefined') {
        return;
      }

      const video = this.elementRef.nativeElement;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.loop = true;
      video.style.opacity = '0';

      const mediaQuery =
        typeof window.matchMedia === 'function'
          ? window.matchMedia('(prefers-reduced-motion: reduce)')
          : null;

      this.prefersReducedMotion = Boolean(mediaQuery?.matches);

      const handleReducedMotionChange = (event: MediaQueryListEvent): void => {
        this.prefersReducedMotion = event.matches;
        this.syncPlayback();
      };

      const onPlaying = (): void => this.startFadeLoop();
      const onStop = (): void => this.stopFadeLoop();
      const onLoadedData = (): void => this.updateFrameOpacity();

      mediaQuery?.addEventListener('change', handleReducedMotionChange);
      this.ngZone.runOutsideAngular(() => {
        video.addEventListener('playing', onPlaying);
        video.addEventListener('pause', onStop);
        video.addEventListener('ended', onStop);
        video.addEventListener('loadeddata', onLoadedData);
      });

      if (!this.ambientLazy()) {
        this.isIntersecting = true;
        this.syncPlayback();
      }

      let observer: IntersectionObserver | undefined;
      if (typeof IntersectionObserver !== 'undefined') {
        this.ngZone.runOutsideAngular(() => {
          observer = new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) {
                return;
              }
              this.isIntersecting = entry.isIntersecting;
              this.syncPlayback();
            },
            { rootMargin: '120px 0px', threshold: 0.05 }
          );
          observer.observe(video);
        });
      } else {
        this.isIntersecting = true;
        this.syncPlayback();
      }

      this.destroyRef.onDestroy(() => {
        this.stopFadeLoop();
        observer?.disconnect();
        mediaQuery?.removeEventListener('change', handleReducedMotionChange);
        video.removeEventListener('playing', onPlaying);
        video.removeEventListener('pause', onStop);
        video.removeEventListener('ended', onStop);
        video.removeEventListener('loadeddata', onLoadedData);
        video.pause();
      });
    });
  }

  private syncPlayback(): void {
    const video = this.elementRef.nativeElement;
    if (typeof window === 'undefined') {
      return;
    }

    if (this.prefersReducedMotion) {
      this.stopFadeLoop();
      video.style.opacity = '0';
      video.pause();
      return;
    }

    if (this.ambientLazy() && !this.isIntersecting) {
      this.stopFadeLoop();
      video.pause();
      return;
    }

    if (!this.isHydrated) {
      const src = this.ambientSrc();
      if (!src) {
        return;
      }
      video.src = src;
      video.load();
      this.isHydrated = true;
    }

    if (this.ambientPaused() || !this.isIntersecting) {
      this.stopFadeLoop();
      video.pause();
      return;
    }

    video.play()?.catch(() => {
      // Autoplay can be blocked in headless or power-saving contexts; poster stays visible.
    });
  }

  private updateFrameOpacity(): void {
    const video = this.elementRef.nativeElement;
    if (this.prefersReducedMotion) {
      video.style.opacity = '0';
      return;
    }

    video.style.opacity = computeLoopFadeOpacity(video.currentTime, video.duration).toFixed(3);
  }

  private startFadeLoop(): void {
    if (typeof window === 'undefined' || this.rafId !== 0 || this.prefersReducedMotion) {
      return;
    }

    const tick = (): void => {
      this.rafId = 0;
      const video = this.elementRef.nativeElement;
      this.updateFrameOpacity();

      if (!video.paused && !video.ended && !this.prefersReducedMotion) {
        this.rafId = window.requestAnimationFrame(tick);
      }
    };

    this.ngZone.runOutsideAngular(() => {
      this.rafId = window.requestAnimationFrame(tick);
    });
  }

  private stopFadeLoop(): void {
    if (typeof window !== 'undefined' && this.rafId !== 0) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }
}
