const { test, expect } = require('@playwright/test');

test.describe('Search Functionality Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Start from the home page and navigate to login
    await page.goto('http://localhost:3001');
    await page.click('a[href="/login"]');

    // Login with test credentials
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="password"]', 'testpass');
    await page.click('button[type="submit"]');

    // Wait for redirect to home page
    await page.waitForURL('http://localhost:3001/home');
  });

  test.describe('Album Search Functionality', () => {
    test.beforeEach(async ({ page }) => {
      // Navigate to album page
      await page.click('a[href="/album"]');
      await page.waitForURL('http://localhost:3001/album');
    });

    test('should display albums on page load', async ({ page }) => {
      // Wait for albums to load
      await page.waitForSelector('.grid > div', { timeout: 10000 });

      // Check if albums are displayed
      const albumItems = await page.locator('.grid > div');
      await expect(albumItems.first()).toBeVisible();
    });

    test('should filter albums based on search term', async ({ page }) => {
      // Wait for albums to load
      await page.waitForSelector('.grid > div', { timeout: 10000 });

      // Get initial album count
      const initialAlbums = await page.locator('.grid > div').count();

      // Enter search term
      await page.fill('input[placeholder*="Search albums"]', 'omnis');

      // Wait for filtering
      await page.waitForTimeout(1000);

      // Check if filtered results are displayed
      const filteredAlbums = await page.locator('.grid > div');
      await expect(filteredAlbums.count()).toBeLessThanOrEqual(initialAlbums);

      // Verify that filtered albums contain the search term
      const albumTexts = await filteredAlbums.locator('h3').allTextContents();
      albumTexts.forEach(text => {
        expect(text.toLowerCase()).toContain('omnis');
      });
    });

    test('should show no results for non-matching search term', async ({ page }) => {
      // Wait for albums to load
      await page.waitForSelector('.grid > div', { timeout: 10000 });

      // Enter search term that doesn't match
      await page.fill('input[placeholder*="Search albums"]', 'nonexistentsearchterm');

      // Wait for filtering
      await page.waitForTimeout(1000);

      // Check if no albums are displayed
      const noAlbums = await page.locator('.grid > div');
      await expect(noAlbums.count()).toBe(0);

      // Should show "No users found" message
      await expect(page.locator('text="No users found matching your search."')).toBeVisible();
    });

    test('should clear search and show all albums', async ({ page }) => {
      // Wait for albums to load
      await page.waitForSelector('.grid > div', { timeout: 10000 });

      // Enter search term
      await page.fill('input[placeholder*="Search albums"]', 'omnis');

      // Wait for filtering
      await page.waitForTimeout(1000);

      // Clear search
      await page.fill('input[placeholder*="Search albums"]', '');

      // Wait for results to update
      await page.waitForTimeout(1000);

      // Check if all albums are displayed again
      const allAlbums = await page.locator('.grid > div');
      await expect(allAlbums.first()).toBeVisible();
    });
  });

  test.describe('Photo Search Functionality', () => {
    test.beforeEach(async ({ page }) => {
      // Navigate to photo page
      await page.click('a[href="/photo"]');
      await page.waitForURL('http://localhost:3001/photo');
    });

    test('should display photos on page load', async ({ page }) => {
      // Wait for photos to load
      await page.waitForSelector('ul li', { timeout: 10000 });

      // Check if photos are displayed
      const photoItems = await page.locator('ul li');
      await expect(photoItems.first()).toBeVisible();
    });

    test('should filter photos based on search term', async ({ page }) => {
      // Wait for photos to load
      await page.waitForSelector('ul li', { timeout: 10000 });

      // Get initial photo count
      const initialPhotos = await page.locator('ul li').count();

      // Enter search term
      await page.fill('input[placeholder*="Search photos"]', 'omnis');

      // Wait for filtering
      await page.waitForTimeout(1000);

      // Check if filtered results are displayed
      const filteredPhotos = await page.locator('ul li');
      await expect(filteredPhotos.count()).toBeLessThanOrEqual(initialPhotos);

      // Verify that filtered photos contain the search term
      const photoTexts = await filteredPhotos.allTextContents();
      photoTexts.forEach(text => {
        expect(text.toLowerCase()).toContain('omnis');
      });
    });

    test('should show no results for non-matching search term in photos', async ({ page }) => {
      // Wait for photos to load
      await page.waitForSelector('ul li', { timeout: 10000 });

      // Enter search term that doesn't match
      await page.fill('input[placeholder*="Search photos"]', 'nonexistentsearchterm');

      // Wait for filtering
      await page.waitForTimeout(1000);

      // Check if no photos are displayed
      const noPhotos = await page.locator('ul li');
      await expect(noPhotos.count()).toBe(0);
    });
  });

  test.describe('User Search Functionality', () => {
    test.beforeEach(async ({ page }) => {
      // Navigate to user page
      await page.click('a[href="/user"]');
      await page.waitForURL('http://localhost:3001/user');
    });

    test('should display users on page load', async ({ page }) => {
      // Wait for users to load
      await page.waitForSelector('.grid > div', { timeout: 10000 });

      // Check if users are displayed
      const userItems = await page.locator('.grid > div');
      await expect(userItems.first()).toBeVisible();
    });

    test('should filter users based on search term', async ({ page }) => {
      // Wait for users to load
      await page.waitForSelector('.grid > div', { timeout: 10000 });

      // Get initial user count
      const initialUsers = await page.locator('.grid > div').count();

      // Enter search term
      await page.fill('input[placeholder*="Search users"]', 'Leanne');

      // Wait for filtering
      await page.waitForTimeout(1000);

      // Check if filtered results are displayed
      const filteredUsers = await page.locator('.grid > div');
      await expect(filteredUsers.count()).toBeLessThanOrEqual(initialUsers);

      // Verify that filtered users contain the search term
      const userNames = await filteredUsers.locator('h3').allTextContents();
      userNames.forEach(name => {
        expect(name.toLowerCase()).toContain('leanne');
      });
    });

    test('should show no results for non-matching search term in users', async ({ page }) => {
      // Wait for users to load
      await page.waitForSelector('.grid > div', { timeout: 10000 });

      // Enter search term that doesn't match
      await page.fill('input[placeholder*="Search users"]', 'nonexistentsearchterm');

      // Wait for filtering
      await page.waitForTimeout(1000);

      // Check if no users are displayed
      const noUsers = await page.locator('.grid > div');
      await expect(noUsers.count()).toBe(0);

      // Should show "No users found" message
      await expect(page.locator('text="No users found matching your search."')).toBeVisible();
    });
  });

  test.describe('Navigation Tests', () => {
    test('should navigate between pages successfully', async ({ page }) => {
      // Test navigation to different pages
      const pages = ['/home', '/user', '/album', '/photo'];

      for (const pagePath of pages) {
        await page.goto(`http://localhost:3001${pagePath}`);
        await page.waitForLoadState('networkidle');

        // Check if page loaded successfully (no error messages)
        const errorMessages = await page.locator('.text-red-800, .text-red-200').count();
        expect(errorMessages).toBe(0);
      }
    });

    test('should handle authentication properly', async ({ page }) => {
      // Logout and verify redirect to login
      await page.click('text="Sign out"');
      await page.waitForURL('http://localhost:3001/login');

      // Try to access protected page without auth
      await page.goto('http://localhost:3001/user');
      await page.waitForURL('http://localhost:3001/login');
    });
  });
});
