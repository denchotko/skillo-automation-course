import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Recording...
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('betty123');
  await page.getByRole('textbox', { name: 'email' }).click();
  await page.getByRole('textbox', { name: 'email' }).fill('betty@example.com');
  await page.getByRole('textbox', { name: 'email' }).press('Tab');
  await page.getByPlaceholder('Birth date').fill('1982-05-12');
  await page.getByRole('textbox', { name: 'Password', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('Be1234');
  await page.getByRole('textbox', { name: 'Confirm Password' }).click();
  await page.getByRole('textbox', { name: 'Confirm Password' }).fill('Be1234');
  await page.getByRole('textbox', { name: 'Public info' }).click();
  await page.getByRole('textbox', { name: 'Public info' }).fill('info for Betty');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('alertdialog', { name: 'Successful register!' }).click();
});