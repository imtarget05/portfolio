import { test, expect } from '@playwright/test';

test('homepage loads and shows hero section', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('MAI NGUYEN');
  await expect(page.locator('#projects')).toBeVisible();
});

for (const role of ['backend', 'devops', 'ai', 'network', 'bank', 'erp']) {
  test(`${role} role page shows relevant projects`, async ({ page }) => {
    const response = await page.goto(`/roles/${role}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('article').first()).toBeVisible();
    await expect(page.locator('body')).not.toContainText('border-primary text-primary');
  });
}

test('unknown role returns 404', async ({ page }) => {
  const response = await page.goto('/roles/not-a-role');
  expect(response?.status()).toBe(404);
});

test('mode switch announces its next action', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to Technical Lead Mode' }).click();
  await expect(page.getByRole('button', { name: 'Switch to Recruiter Mode' })).toBeVisible();
});

test('project detail page loads', async ({ page }) => {
  await page.goto('/projects/flashsale');
  await expect(page.locator('h1')).toContainText('FlashSale');
});

test('career center page loads', async ({ page }) => {
  await page.goto('/cv');
  await expect(page.getByRole('heading', { level: 1, name: /Career Center|Trung tâm Nghề nghiệp/i })).toBeVisible();
});

test('immersive page loads', async ({ page }) => {
  await page.goto('/immersive');
  await expect(page.locator('h1')).toBeVisible();
});

test('immersive reduced-motion fallback renders without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/immersive');
  await expect(page.locator('h1')).toBeVisible();
  expect(errors).toEqual([]);
});

test('homepage does not display unverified numeric claims', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#stats')).toBeVisible();
  await expect(page.locator('#stats')).not.toContainText('1,460+');
});

test('contact form is accessible alongside mailto link', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('form', { name: /Contact form|Biểu mẫu liên hệ/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Send via Edge API|Gửi qua Edge API/i })).toBeVisible();
});

test('skills page loads', async ({ page }) => {
  await page.goto('/skills');
  await expect(page.getByRole('heading', { name: /Skills & Capabilities|Kỹ năng & Khả năng/i })).toBeVisible();
});
