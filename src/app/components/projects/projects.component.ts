import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { ProjectCategory, projectsContent } from '../../content/portfolio-content';
import { ProjectLightboxComponent } from './project-lightbox/project-lightbox.component';

export type ProjectFilter = 'all' | ProjectCategory;

interface ProjectFilterOption {
  readonly id: ProjectFilter;
  readonly label: string;
}

@Component({
  selector: 'app-projects',
  imports: [ProjectLightboxComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  protected readonly projects = projectsContent;
  protected readonly filters: readonly ProjectFilterOption[] = [
    { id: 'all', label: 'Todos' },
    { id: 'web', label: 'Web' },
    { id: 'desktop', label: 'Escritorio' },
    { id: 'mobile', label: 'Móvil' },
  ];
  protected readonly selectedFilter = signal<ProjectFilter>('all');
  protected readonly filteredProjects = computed(() => {
    const active = this.selectedFilter();
    return active === 'all'
      ? this.projects.items
      : this.projects.items.filter((item) => item.category === active);
  });

  public selectFilter(filter: ProjectFilter): void {
    this.selectedFilter.set(filter);
  }
}
