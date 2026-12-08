import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { heroContent } from '../../content/portfolio-content';
import { AmbientVideoDirective } from '../../shared/ambient-video.directive';

@Component({
  selector: 'app-home',
  imports: [AmbientVideoDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  protected readonly hero = heroContent;
  protected readonly backgroundPaused = signal(false);

  protected toggleBackgroundMotion(): void {
    this.backgroundPaused.update((paused) => !paused);
  }
}
