import { Component, OnInit, OnDestroy, NgZone, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-preloader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './preloader.component.html',
  styleUrl: './preloader.component.css'
})
export class PreloaderComponent implements OnInit, OnDestroy {
  private ngZone = inject(NgZone);

  progress = signal<number>(0);
  isExiting = signal<boolean>(false);
  isDone = signal<boolean>(false);

  private rafId: number | null = null;
  private exitTimer: ReturnType<typeof setTimeout> | null = null;
  private doneTimer: ReturnType<typeof setTimeout> | null = null;
  private destroyed = false;

  get formattedProgress(): string {
    const val = Math.min(100, Math.max(0, Math.round(this.progress())));
    return val.toString().padStart(2, '0');
  }

  get statusLabel(): string {
    const val = this.progress();
    if (val < 30) return 'INITIALIZING WORKSPACE';
    if (val < 65) return 'LOADING PORTFOLIO ASSETS';
    if (val < 95) return 'PREPARING MOTION & 3D';
    return 'READY';
  }

  ngOnInit(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      this.finishImmediately();
      return;
    }

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reducedMotion) {
      this.finishImmediately();
      return;
    }

    document.body.style.overflow = 'hidden';

    let assetsReady = document.readyState === 'complete';
    if (!assetsReady) {
      window.addEventListener('load', () => { assetsReady = true; }, { once: true });
    }
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => { assetsReady = true; });
    }

    const startTime = performance.now();
    const minDurationMs = 1350;
    const hardCapMs = 2400;

    this.ngZone.runOutsideAngular(() => {
      const step = (now: number) => {
        if (this.destroyed) return;
        const elapsed = now - startTime;
        const rawT = Math.min(1, elapsed / minDurationMs);
        // Smooth cubic ease-out up to 92%, then finishes cleanly to 100 once ready or at hard cap
        const eased = 1 - Math.pow(1 - rawT, 3);
        const capTarget = assetsReady || elapsed >= hardCapMs ? 100 : 92;
        const nextVal = Math.min(capTarget, Math.round(eased * 100));

        if (nextVal !== this.progress()) {
          this.ngZone.run(() => this.progress.set(nextVal));
        }

        if (nextVal >= 100 && (assetsReady || elapsed >= minDurationMs)) {
          this.ngZone.run(() => this.triggerExit());
          return;
        }

        this.rafId = requestAnimationFrame(step);
      };

      this.rafId = requestAnimationFrame(step);
    });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    if (this.exitTimer) clearTimeout(this.exitTimer);
    if (this.doneTimer) clearTimeout(this.doneTimer);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  private triggerExit(): void {
    this.progress.set(100);
    this.exitTimer = setTimeout(() => {
      if (this.destroyed) return;
      this.isExiting.set(true);
      if (typeof document !== 'undefined') {
        document.body.style.overflow = '';
      }
      this.doneTimer = setTimeout(() => {
        if (!this.destroyed) {
          this.isDone.set(true);
        }
      }, 700);
    }, 180);
  }

  private finishImmediately(): void {
    this.progress.set(100);
    this.isExiting.set(true);
    this.isDone.set(true);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }
}
