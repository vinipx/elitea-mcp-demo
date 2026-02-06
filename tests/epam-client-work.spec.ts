import { test, expect } from '@playwright/test';

test.describe('EPAM Services -> Explore Our Client Work flow', () => {
  test('navigates and verifies Client Work is visible', async ({ page }) => {
    // Step 1: Navigate to https://www.epam.com/
    await test.step('Open EPAM homepage', async () => {
      await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });
      // Attempt to accept cookie banner if present to avoid blocking interactions
      const acceptCookiesButton = page.getByRole('button', { name: /accept all|accept|agree/i });
      if (await acceptCookiesButton.isVisible().catch(() => false)) {
        await acceptCookiesButton.click({ trial: false }).catch(() => {});
      }
    });

    // Step 2: Select "Services" from the header menu
    await test.step('Open Services page', async () => {
      // Prefer navigation bar link with accessible role
      const servicesLink =
        page.getByRole('navigation').getByRole('link', { name: /^services$/i });
      await servicesLink.first().click();
      await expect(page).toHaveURL(/\/services\b/i);
      await expect(page).toHaveTitle(/services/i);
    });

    // Step 3: Click the "Explore Our Client Work" link
    await test.step('Click "Explore Our Client Work"', async () => {
      const exploreClientWorkLink = page.getByRole('link', {
        name: /explore.*client work/i,
      });
      await exploreClientWorkLink.first().click();
      await expect(page).toHaveURL(/\/client-work\b/i);
    });

    // Step 4: Verify that "Client Work" text is visible on the page
    await test.step('Verify "Client Work" text is visible', async () => {
      // Prefer heading role for stable assertion
      const clientWorkHeading = page.getByRole('heading', { name: /client work/i });
      await expect(clientWorkHeading).toBeVisible();
      // Optional: also assert title contains "Client Work"
      await expect(page).toHaveTitle(/client work/i);
    });
  });
});
