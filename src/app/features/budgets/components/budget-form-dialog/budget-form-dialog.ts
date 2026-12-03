import { Component, inject } from '@angular/core';
import { MaterialModule } from '../../../../shared/material/material-module';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Budget } from '../../models/budget.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  imports: [MaterialModule, ReactiveFormsModule],
  selector: 'app-budget-form-dialog',
  styleUrl: './budget-form-dialog.scss',
  templateUrl: './budget-form-dialog.html',
})
export class BudgetFormDialog {

private readonly fb = inject(FormBuilder);
private readonly dialogRef = inject(
  MatDialogRef<BudgetFormDialog>
);
readonly data = inject<Budget | null>(MAT_DIALOG_DATA);
readonly form = this.fb.nonNullable.group({
  category: [
    this.data?.category ?? '',
    [Validators.required, Validators.minLength(3)]
  ],
  limit: [
    this.data?.limit ?? 0,
    [Validators.required, Validators.min(1)]
  ]
});

save(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  this.dialogRef.close(this.form.getRawValue());
}
}

