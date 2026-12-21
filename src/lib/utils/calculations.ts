import type { Income, PayFrequency } from '@/types/calculator.types';

/**
 * Calculate total annual income from all income sources
 */
export function calculateTotalAnnualIncome(incomes: Income[]): number {
  return incomes.reduce((total, income) => {
    const amount = parseFloat(income.amount) || 0;
    const hours = parseFloat(income.hours) || 0;

    if (!income.frequency || amount === 0) return total;

    let annualAmount = 0;
    if (income.frequency === 'hourly') {
      // hourly rate * hours per week * 52 weeks
      annualAmount = amount * hours * 52;
    } else {
      // Calculate annual income based on frequency
      const multipliers: Record<Exclude<PayFrequency, 'hourly'>, number> = {
        'weekly': 52,
        'biweekly': 26,
        'semimonthly': 24,
        'monthly': 12,
      };

      annualAmount = amount * (multipliers[income.frequency as Exclude<PayFrequency, 'hourly'>] || 12);
    }

    return total + annualAmount;
  }, 0);
}

/**
 * Calculate household size for validation
 */
export function calculateHouseholdSize(
  children0To5: string,
  children6To16: string,
  children17To18: string,
  isMarried: boolean
): number {
  return (parseInt(children0To5) || 0) +
         (parseInt(children6To16) || 0) +
         (parseInt(children17To18) || 0) +
         (isMarried ? 2 : 1);
}

/**
 * Check if all income sources are valid
 */
export function validateIncomes(incomes: Income[]): boolean {
  return incomes.every(income => {
    if (!income.frequency) return false;

    const amount = Number(income.amount);
    if (!Number.isFinite(amount) || amount <= 0) return false;

    if (income.frequency === 'hourly') {
      const hours = Number(income.hours);
      if (!Number.isFinite(hours) || hours <= 0) return false;
    }

    return true;
  });
}

/**
 * Generate unique ID for income entries
 */
export function generateIncomeId(): string {
  return crypto.randomUUID();
}
