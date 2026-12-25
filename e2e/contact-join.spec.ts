import { expect, test } from '@playwright/test';

test('the old contact address leads to the home', async ({ page }) => {
  await page.goto('/ko/contact');
  await expect(page).toHaveURL(/\/ko$/);
  await expect(page.locator('#contact')).toContainText('RISE CREW와 함께할 분을 찾습니다');
  await expect(page.locator('header a[href="/ko/contact"]')).toHaveCount(0);
});

test('join shows the status, who can apply, six benefits and one answer at a time', async ({
  page,
}) => {
  await page.goto('/en/join');
  await expect(page.locator('h1')).toHaveText('Apply to RISE CREW');
  // The teams' intake is closed, so no status card and no "next intake" notice.
  await expect(page.locator('section[aria-labelledby="status-title"]')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText('first half of 2027');
  const who = page.locator('section[aria-labelledby="who-title"]');
  await expect(who).toContainText('Humanities and Social Sciences Campus');
  await expect(who).toContainText('Startup team');
  await expect(who).not.toContainText('Solo founder');
  await expect(who).toContainText('can apply as club officers when we recruit them');
  await expect(page.locator('[data-benefit]')).toHaveCount(6);
  await expect(page.locator('section[aria-labelledby="benefits-title"]')).not.toContainText(
    'internship',
  );
  const one = page.locator('details', {
    hasText: 'Can students from other universities or graduates join?',
  });
  const two = page.locator('details').first();
  await expect(one).not.toHaveAttribute('open', '');
  await one.locator('summary').click();
  await expect(one).toHaveAttribute('open', '');
  await two.locator('summary').click();
  await expect(two).toHaveAttribute('open', '');
  await expect(one).not.toHaveAttribute('open', '');
});

test('a link to a question opens its answer', async ({ page }) => {
  await page.goto('/ko/join#faq-other-schools');
  await expect(page.locator('#faq-other-schools')).toHaveAttribute('open', '');
});

test('with the officers round closed, nothing on the site says it is open', async ({ page }) => {
  await page.goto('/ko/join');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('#officers')).toHaveCount(0);
  await expect(page.locator('a[href$="#officers"]')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText('모집 중');
  await expect(page.locator('[data-closed-notice]')).toContainText('현재는 모집 기간이 아닙니다.');

  // Even on a day the round was running, the button does not come back.
  await page.clock.setFixedTime(new Date('2026-12-13T12:00:00+09:00'));
  await page.goto('/ko');
  await expect(page.locator('#recruit-title')).toBeVisible();
  await expect(page.locator('section[aria-labelledby="recruit-title"]')).toContainText(
    '현재는 모집 기간이 아닙니다.',
  );
  await expect(page.locator('[data-officer-line]')).toHaveCount(0);
  await expect(page.locator('[data-recruit-button]')).toHaveCount(0);
});

test('teams only: the FAQ sends a person on their own to the officers', async ({ page }) => {
  await page.goto('/ko/join#faq-teams-only');
  const answer = page.locator('#faq-teams-only');
  await expect(answer).toContainText('창업팀 단위로만 지원할 수 있습니다');
  await expect(answer).toContainText('운영진');
  await expect(page.locator('main')).not.toContainText('1인 창업가');
  await expect(page.locator('main')).not.toContainText('skku_anchor');
});
