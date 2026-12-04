import { AfterViewInit, Component, effect, input, output, viewChild } from '@angular/core';
import { MaterialModule } from '../../../../shared/material/material-module';
import { Budget } from '../../models/budget.model';
import { MatTableDataSource } from '@angular/material/table';
import {
  MatSort,
  MatSortModule
} from '@angular/material/sort';
import {
  MatPaginator,
  MatPaginatorModule
} from '@angular/material/paginator';
@Component({
  imports: [MaterialModule],
  selector: 'app-budget-table',
  styleUrl: './budget-table.scss',
  templateUrl: './budget-table.html',
})
export class BudgetTable implements AfterViewInit{

  constructor() {
  effect(() => {
    this.dataSource.data = this.budgets();
  });
}

readonly sort = viewChild.required(MatSort);
  readonly budgets = input.required<Budget[]>();
readonly paginator = viewChild.required(MatPaginator);
readonly deleteBudget = output<number>();
readonly editBudget = output<Budget>();
readonly displayedColumns = [
  'category',
  'limit',
  'spent',
  'actions'
];

readonly dataSource = new MatTableDataSource<Budget>([]);

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort();
      this.dataSource.paginator = this.paginator();

  }


  applyFilter(value: string): void {
  this.dataSource.filter = value.trim().toLowerCase();

  this.dataSource.paginator?.firstPage();
}
}
