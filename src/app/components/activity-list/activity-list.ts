import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';

import { ActivityItem } from '../../models/analysis';

@Component({
  selector: 'app-activity-list',
  imports: [DatePipe],
  templateUrl: './activity-list.html',
  styleUrl: './activity-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityList {
  readonly activity = input.required<ActivityItem[]>();
}
