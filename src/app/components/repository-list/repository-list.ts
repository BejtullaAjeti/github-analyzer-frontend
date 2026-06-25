import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';

import { RepoSummary } from '../../models/analysis';

@Component({
  selector: 'app-repository-list',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './repository-list.html',
  styleUrl: './repository-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RepositoryList {
  readonly repos = input.required<RepoSummary[]>();
  readonly expanded = signal(false);
  readonly visibleRepos = computed(() =>
    this.expanded() ? this.repos() : this.repos().slice(0, 8),
  );
}
