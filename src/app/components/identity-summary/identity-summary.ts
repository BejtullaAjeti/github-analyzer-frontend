import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';

import { AnalysisResult } from '../../models/analysis';

@Component({
  selector: 'app-identity-summary',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './identity-summary.html',
  styleUrl: './identity-summary.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IdentitySummary {
  readonly result = input.required<AnalysisResult>();
  readonly pulseBars = computed(() => {
    const count = Math.max(this.result().activity.length, 4);
    return Array.from({ length: 18 }, (_, index) => 18 + ((index * 17 + count * 11) % 42));
  });
}
