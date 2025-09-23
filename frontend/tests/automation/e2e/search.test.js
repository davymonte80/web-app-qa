const { test, expect } = require('@playwright/test');

test.describe('Album Search Functionality', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the album page
    await page.goto('http://localhost:3000/album');

    // Mock the authentication if needed
    // For now, assuming the page loads with some data
  });

  test('should display albums on page load', async ({ page }) => {
    // Wait for albums to load
    await page.waitForSelector('ul li');

    // Check if albums are displayed
    const albumItems = await page.locator('ul li');
    await expect(albumItems.first()).toBeVisible();
  });

  test('should filter albums based on search term', async ({ page }) => {
    // Wait for albums to load
    await page.waitForSelector('ul li');

    // Get initial album count
    const initialAlbums = await page.locator('ul li').count();

    // Enter search term
    await page.fill('input[placeholder="Search albums..."]', 'omnis');

    // Wait for filtering
    await page.waitForTimeout(500);

    // Check if filtered results are displayed
    const filteredAlbums = await page.locator('ul li');
    await expect(filteredAlbums.count()).toBeLessThanOrEqual(initialAlbums);

    // Verify that filtered albums contain the search term
    const albumTexts = await filteredAlbums.allTextContents();
    albumTexts.forEach(text => {
      expect(text.toLowerCase()).toContain('omnis');
    });
  });

  test('should show no results for non-matching search term', async ({ page }) => {
    // Wait for albums to load
    await page.waitForSelector('ul li');

    // Enter search term that doesn't match
    await page.fill('input[placeholder="Search albums..."]', 'nonexistentsearchterm');

    // Wait for filtering
    await page.waitForTimeout(500);

    // Check if no albums are displayed
    const noAlbums = await page.locator('ul li');
    await expect(noAlbums.count()).toBe(0);
  });

  test('should clear search and show all albums', async ({ page }) => {
    // Wait for albums to load
    await page.waitForSelector('ul li');

    // Enter search term
    await page.fill('input[placeholder="Search albums..."]', 'omnis');

    // Wait for filtering
    await page.waitForTimeout(500);

    // Clear search
    await page.fill('input[placeholder="Search albums..."]', '');

    // Wait for results to update
    await page.waitForTimeout(500);

    // Check if all albums are displayed again
    const allAlbums = await page.locator('ul li');
    await expect(allAlbums.first()).toBeVisible();
  });
});
