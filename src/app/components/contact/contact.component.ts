import { ChangeDetectionStrategy, Component } from '@angular/core';
import { contactContent } from '../../content/portfolio-content';
import { createEmailCopier } from '../../shared/copy-email.helper';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  protected readonly contact = contactContent;
  private readonly emailCopier = createEmailCopier();
  protected readonly emailCopied = this.emailCopier.copied;

  protected copyEmail(): Promise<void> {
    return this.emailCopier.copy(this.contact.email);
  }
}
