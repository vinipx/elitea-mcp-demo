import { test, expect } from '@playwright/test';

// Test Description: Navigate Epam Website and Validate Client Work Section

test.describe('Epam Client Work Navigation', () => {
  test('Navigate Epam Website and Validate Client Work', async ({ page }) => {
    // Step 1: Navigate to the website
    try {
      await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.setViewportSize({ width: 1280, height: 800 });
    } catch (error) {
      console.error('Navigation failed:', error);
      throw error;
    }

    // Step 2: Select "Services" from the header menu
    try {
      await page.hover('text=Services');
    } catch (error) {
      console.error('Hover over Services failed:', error);
      throw error;
    }

    // Step 3: Click the "Explore Our Client Work" link
    try {
      await page.click('text=Explore Our Client Work', { timeout: 30000 });
    } catch (error) {
      console.error('Click on Explore Our Client Work failed:', error);
      throw error;
    }

    // Step 4: Assert "Client Work" is visible
    try {
      const clientWorkSection = page.locator('text=Client Work');
      await expect(clientWorkSection).toBeVisible({ timeout: 30000 });
    } catch (error) {
      console.error('Validation for Client Work visibility failed:', error);
      throw error;
    }
  });
});
