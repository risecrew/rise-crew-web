import { expect, test } from '@playwright/test';

test('the VCC page lists every recorded session, and each opens its card news', async ({
  page,
}) => {
  await page.goto('/ko/program');
  await page.getByRole('link', { name: '회차별로 보기' }).click();
  await page.waitForURL('**/ko/program/vcc');
  await expect(page.locator('[data-vcc-session]')).toHaveCount(13);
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
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(button).toBeFocused();
});
