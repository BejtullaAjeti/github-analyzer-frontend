import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';

import { LanguageShare } from '../../models/analysis';

@Component({
  selector: 'app-language-breakdown',
  imports: [DecimalPipe],
  templateUrl: './language-breakdown.html',
  styleUrl: './language-breakdown.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageBreakdown {
  readonly languages = input.required<LanguageShare[]>();

  formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
}
