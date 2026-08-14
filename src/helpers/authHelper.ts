import { Page } from '@playwright/test';
import { LoginPage, InventoryPage } from '../pages';
import { USERS } from '../data/testData';

/** Logs in as standard user and lands on inventory. */
export async function loginAsStandardUser(page: Page): Promise<InventoryPage> {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  await login.open();
  await login.loginAs(USERS.standard);
  await inventory.expectLoaded();
  return inventory;
}

/** Rough check that an array is sorted ascending / descending. */
export function isSortedAscending(values: number[] | string[]): boolean {
  for (let i = 1; i < values.length; i++) {
    if (values[i] < values[i - 1]) return false;
  }
  return true;
}

export function isSortedDescending(values: number[] | string[]): boolean {
  for (let i = 1; i < values.length; i++) {
    if (values[i] > values[i - 1]) return false;
  }
  return true;
}

export function roundMoney(n: number): number {
  return Math.round(n * 100) / 100;
}
