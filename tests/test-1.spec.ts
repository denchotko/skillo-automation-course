import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://training.skillo-bg.com:4300/users/login');
  await page.getByRole('link', { name: 'Register' }).click();
  

});