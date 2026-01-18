const { test, expect } = require('@playwright/test');

test.describe('Positions / Candidate flow', () => {
  test('Positions page loads and can open a position', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('go-to-positions').click();
    await expect(page.getByRole('heading', { name: 'Posiciones' })).toBeVisible();
    const viewBtn = page.locator('[data-testid^=view-process-]').first();
    await expect(viewBtn).toBeVisible();
    await viewBtn.click();
    await expect(page.locator('h2')).toBeVisible();
  });

  test('Add a candidate and change phase by drag-and-drop (happy path)', async ({ page }) => {
    const firstName = `E2E_First_${Date.now()}`;
    const lastName = 'Candidate';
    const email = `e2e.${Date.now()}@example.com`;
    const fullName = `${firstName} ${lastName}`;

    // Create candidate via Add Candidate form
    await page.goto('/add-candidate');
    await page.getByTestId('input-firstName').fill(firstName);
    await page.getByTestId('input-lastName').fill(lastName);
    await page.getByTestId('input-email').fill(email);
    await page.getByTestId('submit-add-candidate').click();

    // Expect success message
    await expect(page.locator('text=Candidato añadido con éxito')).toBeVisible({ timeout: 5000 });

    // Go to positions and open first position
    await page.goto('/positions');
    const firstView = page.locator('[data-testid^=view-process-]').first();
    await expect(firstView).toBeVisible();
    await firstView.click();

    // Wait for the candidate card to appear in one of the stages
    const candidateCardLocator = page.locator(`xpath=//div[contains(@class,'card')][.//text()[normalize-space()="${fullName}"]]`);
    await expect(candidateCardLocator).toBeVisible({ timeout: 7000 });

    // Drag candidate to the next stage (if exists)
    const stageBodies = page.locator('[data-testid^=stage-body-]');
    const dest = stageBodies.nth(1);
    await expect(dest).toBeVisible();

    await candidateCardLocator.dragTo(dest);

    // Assert candidate is now visible in destination stage
    await expect(dest.locator(`text=${fullName}`)).toBeVisible({ timeout: 5000 });
  });
});
