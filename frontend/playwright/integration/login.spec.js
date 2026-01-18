const { test, expect } = require('@playwright/test');

test('Dashboard accessibility and navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Dashboard del Reclutador' })).toBeVisible();
  await expect(page.getByTestId('add-candidate-button')).toBeVisible();
  await expect(page.getByTestId('go-to-positions')).toBeVisible();
});
