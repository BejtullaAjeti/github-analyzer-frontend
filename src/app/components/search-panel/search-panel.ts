import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-panel',
  imports: [FormsModule],
  templateUrl: './search-panel.html',
  styleUrl: './search-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchPanel {
  readonly loading = input(false);
  readonly submitted = output<string>();
  readonly query = signal('');

  submit(): void {
    const query = this.query().trim();
    if (query && !this.loading()) {
      this.submitted.emit(query);
    }
  }
}
