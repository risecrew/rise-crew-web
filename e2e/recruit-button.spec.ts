import { expect, test } from '@playwright/test';

test('the recruiting button follows the visitor to the open round', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-13T12:00:00+09:00'));
  await page.goto('/ko/network');
  const button = page.locator('[data-recruit-button]');
  await expect(button).toContainText('D-6');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(button).toBeInViewport();
  await button.getByRole('link').click();
  await page.waitForURL('**/ko/join#officers');
  await expect(page.locator('#officers')).toBeInViewport();
  await expect(button).toHaveCount(0);
});

test('the recruiting button can be closed, and is gone once the round ends', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-19T12:00:00+09:00'));
  await page.goto('/ko');
  const button = page.locator('[data-recruit-button]');
  await expect(button).toContainText('오늘 마감');
  await button.getByRole('button').click();
  await expect(button).toHaveCount(0);
  await page.reload();
  await expect(page.locator('h1')).toBeVisible();
  await expect(button).toHaveCount(0);

  await page.evaluate(() => sessionStorage.clear());
  await page.clock.setFixedTime(new Date('2026-12-20T00:30:00+09:00'));
  await page.reload();
  await expect(page.locator('h1')).toBeVisible();
  await expect(button).toHaveCount(0);
});
