import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  signal,
  viewChild,
} from '@angular/core';
import { PortfolioProject } from '../../../content/portfolio-content';

@Component({
  selector: 'app-project-lightbox',
  imports: [],
  templateUrl: './project-lightbox.component.html',
  styleUrl: './project-lightbox.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectLightboxComponent {
  protected readonly activeProject = signal<PortfolioProject | null>(null);
  protected readonly activeImageIndex = signal(0);
  protected readonly activeImage = computed(
    () => this.activeProject()?.images[this.activeImageIndex()] ?? null
  );

  private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('lightboxDialog');
  private pressedOutside = false;

  /** Opens the modal lightbox at the requested project screenshot. */
  public open(project: PortfolioProject, imageIndex: number): void {
    if (!project.images[imageIndex]) {
      return;
    }

    this.activeProject.set(project);
    this.activeImageIndex.set(imageIndex);

    const dialog = this.dialogRef()?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  /** Closes the modal lightbox if it is currently open. */
  public close(): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
  }

  protected moveImage(direction: -1 | 1): void {
    const project = this.activeProject();
    if (!project) {
      return;
    }

    const targetIndex = this.activeImageIndex() + direction;
    if (targetIndex < 0 || targetIndex >= project.images.length) {
      return;
    }

    this.activeImageIndex.set(targetIndex);
  }

  protected onDialogClose(): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (dialog) {
      // Clear returnValue so a dismissed close cannot leak a previous button value.
      dialog.returnValue = '';
    }

    this.activeProject.set(null);
    this.activeImageIndex.set(0);
    this.pressedOutside = false;
  }

  protected onKeydown(event: KeyboardEvent): void {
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
    this.moveImage(direction);
  }

  protected onPointerDown(event: PointerEvent): void {
    if (this.supportsNativeClosedBy()) {
      return;
    }

    const dialog = this.dialogRef()?.nativeElement;
    if (!dialog?.open) {
      return;
    }

    this.pressedOutside = this.isOutsideDialog(event, dialog);
  }

  protected onPointerUp(event: PointerEvent): void {
    if (this.supportsNativeClosedBy()) {
      return;
    }

    const dialog = this.dialogRef()?.nativeElement;
    const shouldClose =
      Boolean(dialog?.open) &&
      this.pressedOutside &&
      dialog !== undefined &&
      this.isOutsideDialog(event, dialog);

    this.pressedOutside = false;

    if (shouldClose) {
      dialog.close();
    }
  }

  private supportsNativeClosedBy(): boolean {
    return typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype;
  }

  private isOutsideDialog(event: PointerEvent, dialog: HTMLDialogElement): boolean {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }
}
