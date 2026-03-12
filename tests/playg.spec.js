import { test, expect } from '@playwright/test';

test('test1', async ({ page }) => {
  await page.goto('http://uitestingplayground.com/');
});
test('test2', async ({ page }) => {
  await page.goto('http://uitestingplayground.com/');
  await page.getByRole('link', { name: 'Resources' }).click();
  await page.getByRole('link', { name: 'MDN' }).click();
  await page.getByRole('button', { name: 'Search', exact: true }).click();
});
test('test3', async ({ page }) => {
  await page.goto('http://uitestingplayground.com/');
  await page.getByRole('link', { name: 'AJAX Data' }).click();
});