import { Component, input } from '@angular/core';
import { MaterialModule } from '../../../../shared/material/material-module';

@Component({
  imports: [MaterialModule],
  selector: 'app-budget-summary',
  styleUrl: './budget-summary.scss',
  templateUrl: './budget-summary.html',
})

  export class BudgetSummary {

  readonly totalBudget = input.required<number>();

  readonly totalSpent = input.required<number>();

  readonly remaining = input.required<number>();


}
