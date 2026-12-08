import { ChangeDetectionStrategy, Component } from '@angular/core';
import { aboutContent } from '../../content/portfolio-content';
import { createEmailCopier } from '../../shared/copy-email.helper';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  protected readonly about = aboutContent;
  private readonly emailCopier = createEmailCopier();
  protected readonly emailCopied = this.emailCopier.copied;

  protected copyEmail(): Promise<void> {
    return this.emailCopier.copy(this.about.contactEmail);
  }
}
