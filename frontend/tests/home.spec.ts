import { test, expect } from '@playwright/test';

test('homepage should render and show explore button', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Hospital Flow|Smart Hospital Flow/i);
  await expect(page.locator('text=Explore the platform')).toBeVisible();
});
