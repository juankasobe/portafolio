import { ChangeDetectionStrategy, Component } from '@angular/core';
import { heroContent } from '../../content/portfolio-content';
import { HeroTerminalComponent } from './hero-terminal/hero-terminal.component';

@Component({
  selector: 'app-home',
  imports: [HeroTerminalComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  protected readonly hero = heroContent;
}
