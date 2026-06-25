import { ChangeDetectionStrategy, Component, OnDestroy, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Subscription, finalize } from 'rxjs';

import { ActivityList } from './components/activity-list/activity-list';
import { IdentitySummary } from './components/identity-summary/identity-summary';
import { LanguageBreakdown } from './components/language-breakdown/language-breakdown';
import { RepositoryList } from './components/repository-list/repository-list';
import { SearchPanel } from './components/search-panel/search-panel';
import { AnalysisResult } from './models/analysis';
import { GitHubAnalyzerService } from './services/github-analyzer.service';

@Component({
  selector: 'app-root',
  imports: [
    DatePipe,
    SearchPanel,
    IdentitySummary,
    LanguageBreakdown,
    RepositoryList,
    ActivityList,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnDestroy {
  private readonly analyzer = inject(GitHubAnalyzerService);
  private request?: Subscription;

  protected readonly result = signal<AnalysisResult | null>(null);
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  protected analyze(query: string): void {
    this.request?.unsubscribe();
    this.loading.set(true);
    this.error.set('');
    this.request = this.analyzer
      .analyze(query)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (result) => this.result.set(result),
        error: (error: Error) => this.error.set(error.message),
      });
  }

  ngOnDestroy(): void {
    this.request?.unsubscribe();
  }
}
