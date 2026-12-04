import { Injectable, signal, computed } from '@angular/core';
import { Budget } from '../models/budget.model';

@Injectable({
  providedIn: 'root'
})
export class BudgetsService {

  private readonly state = signal<Budget[]>([
    { id: 1, category: 'Alimentación', limit: 400, spent: 280 },
    { id: 2, category: 'Ocio', limit: 250, spent: 210 },
    { id: 3, category: 'Transporte', limit: 150, spent: 60 }
  ]);

  readonly budgets = this.state.asReadonly();

  readonly totalBudget = computed(() =>
    this.state().reduce((total, budget) => total + budget.limit, 0)
  );

  readonly totalSpent = computed(() =>
    this.state().reduce((total, budget) => total + budget.spent, 0)
  );

  readonly remaining = computed(() =>
    this.totalBudget() - this.totalSpent()
  );

  addBudget(budget: any): void {
      const newBudget: Budget = {
    id: Date.now(),
    ...budget,
    spent: 0
  };
    this.state.update(budgets => [...budgets, newBudget]);
  }

  removeBudget(id: number): void {
    this.state.update(budgets =>
      budgets.filter(budget => budget.id !== id)
    );
  }

  updateBudget(id: number, data: any): void {
    this.state.update(budgets =>
      budgets.map(budget =>
        budget.id === id ? { ...budget, ...data } : budget
      )
    );
  }
}