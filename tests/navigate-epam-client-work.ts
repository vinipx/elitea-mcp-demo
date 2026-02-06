import { test, expect } from '@playwright/test';

// Test Description: Navigate Epam Website and Validate Client Work Section
// This test covers: navigation to epam.com, selecting Services, clicking Explore Our Client Work, and asserting visibility of "Client Work" text.
// Best practices: robust selectors, explicit waits where appropriate, error handling via assertions, modular steps.

// Helper: wrap actions with descriptive step logging
async function safeStep<T>(description: string, action: () => Promise<T>): Promise<T> {
  try {
    return await action();
  } catch (error) {
    throw new Error(`Step failed: ${description}. Error: ${error instanceof Error ? error.message : String(error)}`);
  }
}

// Test Name: playwrightNavigationTest - Navigate Epam Website and Validate Client Work
test('playwrightNavigationTest - Navigate Epam Website and Validate Client Work', async ({ page }) => {
  // Configure viewport and timeouts for stability
  await page.context().setDefaultTimeout(30000);
  await page.setViewportSize({ width: 1366, height: 900 });

  // Step 1: Navigate to the website and wait for network to be idle
  await safeStep('Navigate to https://www.epam.com/', async () => {
    await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });
    // Ensure critical header is visible
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible({ timeout: 30000 });
  });

  // Optional: Handle cookie banners or popups if present
  // Example: const acceptCookies = page.getByRole('button', { name: /accept/i }); if (await acceptCookies.isVisible()) await acceptCookies.click();

  // Step 2: Select "Services" from header menu
  await safeStep('Select Services from the header', async () => {
    const servicesLink = page.getByRole('link', { name: 'Services' }).first();
    await expect(servicesLink).toBeVisible();
    await servicesLink.hover();
    // Click to navigate (hover may not navigate on desktop; link click is reliable)
    await servicesLink.click();
    await expect(page).toHaveURL(/\/services(\/?|\?.*)$/);
  });

  // Step 3: Click the "Explore Our Client Work" link on Services page
  await safeStep('Click Explore Our Client Work', async () => {
    const exploreClientWorkLink = page.getByRole('link', { name: 'Explore Our Client Work' });
    await expect(exploreClientWorkLink).toBeVisible({ timeout: 30000 });
    await exploreClientWorkLink.click();
    await expect(page).toHaveURL(/\/services\/client-work(\/?|\?.*)$/);
  });

  // Step 4: Assert "Client Work" is visible on the page
  await safeStep('Assert Client Work heading is visible', async () => {
    const clientWorkHeading = page.getByRole('heading', { level: 1, name: /Client\s*Work/i });
    await expect(clientWorkHeading).toBeVisible({ timeout: 30000 });
  });

  // Optional: capture screenshot for validation
  // await page.screenshot({ path: 'test-artifacts/client-work.png', fullPage: true });
});
