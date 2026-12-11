import { expect, test } from '@playwright/test';

test('the VCC page lists every recorded session, and each opens its card news', async ({
  page,
}) => {
  await page.goto('/ko/program');
  await page.getByRole('link', { name: '회차별로 보기' }).click();
  await page.waitForURL('**/ko/program/vcc');
  await expect(page.locator('[data-vcc-session]')).toHaveCount(13);
  await expect(page.locator('[data-vcc-session]').first()).toContainText('14차');
  await expect(page.locator('main')).toContainText('14번');

  const third = page.locator('[data-vcc-session="3"]');
  await expect(third).toContainText('숫자를 알아야 비즈니스를 실행할 수 있다');
  await expect(third).toContainText('RISE CREW 멘토');
  const button = third.getByRole('button', { name: '3차 카드뉴스 3장 크게 보기' });
  await button.click();
  const viewer = page.getByRole('dialog', { name: 'VCC 3차 카드뉴스' });
  await expect(viewer).toContainText('1 / 3');
  await viewer.getByRole('button', { name: '다음' }).click();
  await expect(viewer).toContainText('2 / 3');
  await expect(viewer.getByRole('img')).toHaveJSProperty('complete', true);
  // A sideways swipe on a trackpad moves one card; an up-and-down one moves nothing behind.
  const scrolled = await page.evaluate(() => window.scrollY);
  await page.evaluate(() => {
    const dialog = document.querySelector('dialog[open]')!;
    for (const deltaX of [20, 40, 60, 40, 20])
      dialog.dispatchEvent(new WheelEvent('wheel', { deltaX, bubbles: true, cancelable: true }));
  });
  await expect(viewer).toContainText('3 / 3');
  await page.mouse.wheel(0, 600).catch(() => {}); // not on mobile WebKit
  expect(await page.evaluate(() => window.scrollY)).toBe(scrolled);
  await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden');
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(button).toBeFocused();
});

test('the program page lists the VCC sessions in a row that moves sideways, and each leads to its place', async ({
  page,
}) => {
  await page.goto('/ko/program');
  const cards = page.locator('#campus a[href*="#session-"]');
  await expect(cards).toHaveCount(13);
  await expect(cards.first()).toContainText('VCC 14차');
  await expect(cards.last()).toContainText('VCC 2차');
  await expect(cards.last()).not.toBeInViewport();
  await cards.last().focus();
  await expect(cards.last()).toBeInViewport();
  await cards.nth(1).click();
  await page.waitForURL('**/ko/program/vcc#session-13');
  await expect(page.locator('#session-13')).toBeInViewport();
});
