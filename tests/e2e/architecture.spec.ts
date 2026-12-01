import { test, expect } from '@playwright/test';

for (const slug of ['flashsale', 'aks-sre', 'quanlykho', 'incidentiq']) {
  test(`${slug} renders its architecture instead of an empty explorer`, async ({ page }) => {
    const response = await page.goto(`/projects/${slug}`);
    expect(response?.status()).toBe(200);
    const svg = page.locator('svg[aria-label="Architecture diagram"]');
    await expect(svg).toBeVisible();
    const box = await svg.boundingBox();
    expect(box?.height).toBeGreaterThan(250);
    await expect(svg.locator('g[data-node-id]').first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'System Flow', exact: true })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Observability', exact: true })).toHaveCount(0);
  });
}

test('infrastructure explorers render every supplied diagram', async ({ page }) => {
  const response = await page.goto('/architecture');
  expect(response?.status()).toBe(200);
  await expect(page.locator('svg[aria-label="Architecture diagram"]')).toHaveCount(4);
  for (const svg of await page.locator('svg[aria-label="Architecture diagram"]').all()) {
    await expect(svg).toBeVisible();
    const bounds = await svg.getAttribute('viewBox');
    expect(bounds).toBeTruthy();
  }
  await expect(page.locator('[data-evidence-status="production-verified"]')).toHaveCount(0);
});

test('viewer supports zoom, reset, selection, fullscreen and SVG export', async ({ page }) => {
  await page.goto('/projects/flashsale');
  const svg = page.locator('svg[aria-label="Architecture diagram"]');
  await expect(svg).toBeVisible();
  await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
  await expect(page.getByRole('status', { name: 'Diagram zoom' })).toHaveText('110%');
  await svg.focus();
  await page.keyboard.press('ArrowRight');
  await expect(svg.locator('[data-viewport]')).toHaveAttribute('transform', /translate\(-30 0\)/);
  await page.getByRole('button', { name: 'Reset view' }).click();
  await expect(page.getByRole('status', { name: 'Diagram zoom' })).toHaveText('100%');
  await svg.locator('g[data-node-id]').first().focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('region', { name: 'Selected component' })).toBeVisible();
  await page.getByRole('button', { name: 'Fullscreen', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Exit fullscreen', exact: true })).toBeVisible();
  await expect(svg).toHaveCSS('touch-action', 'none');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Fullscreen', exact: true })).toBeVisible();
  const downloadEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download SVG' }).click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toMatch(/\.svg$/);
});

for (const width of [375, 390, 430, 1280, 1440]) {
  test(`architecture fits a ${width}px viewport`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/architecture');
    await expect(page.locator('svg[aria-label="Architecture diagram"]')).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`architecture-${width}.png`), fullPage: true });
    await page.goto('/projects/flashsale');
    await expect(page.locator('svg[aria-label="Architecture diagram"]')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('CV displays verified test dates and only an existing draft link', async ({ page }) => {
  const response = await page.goto('/cv');
  expect(response?.status()).toBe(200);
  await expect(page.getByText('Test date:', { exact: false }).first()).toBeVisible();
  await expect(page.getByText('10 January 2025', { exact: false })).toBeVisible();
  const preview = page.getByRole('link', { name: 'Backend CV preview (.txt)' });
  await expect(preview).toBeVisible();
  const href = await preview.getAttribute('href');
  expect((await page.request.get(href!)).status()).toBe(200);
  await expect(page.locator('a[href$="cloud-cv.txt"],a[href$="ai-cv.txt"]')).toHaveCount(0);
});

test('navigation stays inside desktop viewport and resolves homepage anchors', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/architecture');
  for (const button of await page.locator('nav button:visible').all()) {
    const box = await button.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x + box!.width).toBeLessThanOrEqual(1280);
  }
  await page.getByRole('button', { name: 'Open menu' }).click();
  const menu = page.getByRole('dialog', { name: 'Site navigation' });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole('link', { name: 'Contact', exact: true })).toHaveAttribute('href', '/#contact');
  await page.keyboard.press('Escape');
  await expect(menu).not.toBeVisible();
});
