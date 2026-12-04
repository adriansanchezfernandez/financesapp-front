import { Component, computed, inject, signal } from '@angular/core';
import { MaterialModule } from '../../../../shared/material/material-module';
import { Budget } from '../../models/budget.model';
import { BudgetSummary } from '../../components/budget-summary/budget-summary';
import { BudgetTable } from '../../components/budget-table/budget-table';
import { BudgetFormDialog } from '../../components/budget-form-dialog/budget-form-dialog';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog, ConfirmDialogData } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import { filter, tap } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BudgetsService } from '../../services/budget.service';

@Component({
  imports: [MaterialModule, BudgetSummary, BudgetTable],
  selector: 'app-budgets',
  styleUrl: './budgets.scss',
  templateUrl: './budgets.html',
})


export class Budgets {

private readonly budgetsService = inject(BudgetsService);
 readonly budgets = this.budgetsService.budgets;

readonly totalBudget = this.budgetsService.totalBudget;

readonly totalSpent = this.budgetsService.totalSpent;

readonly remaining = this.budgetsService.remaining;

private readonly dialog = inject(MatDialog);
private readonly snackBar = inject(MatSnackBar);

removeBudget(id: number): void {
const dialogRef = this.dialog.open<
    ConfirmDialog,
    ConfirmDialogData,
    boolean
  >(ConfirmDialog, {
    width: '400px',
    data: {
      title: 'Eliminar presupuesto',
      message: '¿Estás seguro de que quieres eliminar este presupuesto?'
    }
  });

  dialogRef.afterClosed()
    .pipe(
      filter(result => result === true),
      tap(() => console.log('Eliminación confirmada'))
    )
    .subscribe(() => {
     this.budgetsService.removeBudget(id);

      this.showNotification('Presupuesto eliminado correctamente');
    });
}


openBudgetDialog(budget: Budget | null = null): void {

  const dialogRef = this.dialog.open<
    BudgetFormDialog,
    Budget | null
  >(BudgetFormDialog, {
    width: '450px',
    disableClose: true,
    data: budget
  });

  dialogRef.afterClosed().subscribe(result => {

    if (!result) {
      return;
    }

    if (budget) {
          this.budgetsService.updateBudget(budget.id, result);
      this.budgetsService.updateBudget(budget.id, result);


       this.showNotification('Presupuesto actualizado correctamente');
    } else {
      const newBudget: Budget = {
        id: Date.now(),
        ...result,
        spent: 0
      };

    this.budgetsService.addBudget(newBudget);
        this.showNotification('Presupuesto creado correctamente');

    }
  });
}

private showNotification(message: string): void {
  this.snackBar.open(message, 'Cerrar', {
    duration: 3000,
    horizontalPosition: 'end',
    verticalPosition: 'bottom'
  });
}

}
