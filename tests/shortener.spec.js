import { test, expect } from '@playwright/test';

test.describe('URL Shortener App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('should display the URL shortener page', async ({ page }) => {
    await expect(page.locator('text=URL Shortener')).toBeVisible();
  });

  test('should show error for invalid URL', async ({ page }) => {
    await page.fill('input[label="Original URL"]', 'invalid-url');
    await page.click('button:has-text("Shorten URL")');
    await expect(page.locator('text=Please enter a valid URL.')).toBeVisible();
  });

  test('should create a short URL for a valid URL', async ({ page }) => {
    const url = 'https://example.com';
    await page.fill('input[label="Original URL"]', url);
    await page.fill('input[label="Expiry (minutes)"]', '10');
    await page.fill('input[label="Preferred Shortcode (optional)"]', '');
    await page.click('button:has-text("Shorten URL")');
    await expect(page.locator('text=Short URL created:')).toBeVisible();
  });
});
