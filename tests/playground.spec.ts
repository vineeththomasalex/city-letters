import { expect, test, type Page } from '@playwright/test';

const prefix = (page: Page) => page.getByLabel('Your starting letters');
const branches = (page: Page) => page.getByRole('group', { name: 'Five most likely next tokens' }).getByRole('button');

test.beforeEach(async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const external: string[] = [];
  page.on('request', request => {
    if (request.url().startsWith('http') && new URL(request.url()).origin !== origin) external.push(request.url());
  });
  page.on('pageerror', error => { throw error; });
  await page.goto('./');
  await expect(page.getByRole('heading', { name: 'London ranks first' })).toBeVisible();
  expect(external).toEqual([]);
});

test('steer, undo, follow a complete route, and resume after Stop', async ({ page }) => {
  await expect(branches(page).first()).toHaveAccessibleName(/^Choose g, 33\.2%/);
  await expect(page.getByLabel('Compare with')).toHaveValue('longxi');
  await page.getByRole('button', { name: /^Choose d,/ }).click();
  await expect(prefix(page)).toHaveValue('Lond');
  await page.getByRole('button', { name: 'Undo' }).click();
  await prefix(page).press('Enter');
  await expect(prefix(page)).toHaveValue('Long');
  await page.getByRole('button', { name: 'Reset' }).click();
  await page.getByRole('button', { name: /^Stop at London,/ }).click();
  await expect(prefix(page)).toHaveValue('London');
  await expect(page.getByText('This spelling is in the training list.')).toBeVisible();
  await page.getByRole('button', { name: 'Keep exploring' }).click();
  await page.getByRole('button', { name: 'All 28 choices' }).click();
  await expect(page.locator('#alphabet button')).toHaveCount(28);
  await page.locator('#alphabet').getByRole('button', { name: /^Space/ }).click();
  await expect(prefix(page)).toHaveValue('London ');
});

test('change the context, isolate the last letter, then replay saved passes', async ({ page }) => {
  await page.getByRole('button', { name: 'Attention', exact: true }).click();
  await page.getByRole('button', { name: 'Score effects' }).click();
  await expect(page.locator('.math-line')).toContainText('Lead +0.637');
  await page.getByRole('button', { name: 'Con', exact: true }).click();
  await expect(branches(page).first()).toHaveAccessibleName(/^Choose d,/);
  await page.getByRole('button', { name: 'Use last letter only' }).click();
  const con = await branches(page).allTextContents();
  await page.getByRole('button', { name: 'Lon', exact: true }).click();
  expect(await branches(page).allTextContents()).toEqual(con);
  await page.getByRole('button', { name: 'Restore all heads' }).click();
  await page.getByRole('button', { name: 'Training', exact: true }).click();
  await expect(page.locator('.observed')).toContainText('of 13');
  await page.getByRole('button', { name: /^Pass 0:/ }).click();
  await expect(page.getByLabel('Training pass', { exact: true })).toHaveValue('0');
  await expect(page.getByText(/No training yet/)).toBeVisible();
  await page.getByRole('button', { name: /^Pass 10:/ }).click();
  await expect(branches(page).first()).toHaveAccessibleName(/^Choose g, 33\.2%/);
  await page.getByRole('button', { name: 'Replay training' }).click();
  await expect(page.getByLabel('Training pass', { exact: true })).toHaveValue('1');
  await page.getByRole('button', { name: 'Pause training replay' }).click();
  await expect(page.getByRole('button', { name: 'Replay training' })).toBeVisible();
});

test('unknown prefixes still generate locally, and a changed temperature reuses the draws', async ({ page }) => {
  await prefix(page).fill('São');
  await expect(page.locator('#input-feedback')).toContainText('sao');
  await prefix(page).fill('Zzzz');
  await page.getByRole('button', { name: /Invent an ending/ }).click();
  const samples = page.locator('.sample');
  await expect(samples).toHaveCount(4);
  const initial = await samples.allTextContents();
  await page.locator('#temperature').press('End');
  await expect(page.locator('.temperature output')).toHaveText('2.0');
  await page.locator('#temperature').fill('1');
  await expect(samples).toHaveText(initial);
  await prefix(page).fill('');
  await page.getByRole('button', { name: 'Whole names' }).click();
  await expect(page.getByText('Start with a letter')).toBeVisible();
});

test('narrow phones retain controls and long names do not overflow the page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await prefix(page).fill('Colonia del Sacramento');
  await expect(page.getByText(/last 12 characters/)).toBeVisible();
  for (const name of ['Whole names', 'Attention', 'Training', 'Invent names']) {
    await page.getByRole('button', { name, exact: true }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
  await page.getByRole('button', { name: 'Guide' }).click();
  await expect(page.getByText('Predict, append, repeat')).toBeVisible();
});
