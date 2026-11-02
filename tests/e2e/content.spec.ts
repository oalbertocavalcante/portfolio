import { expect, test } from '@playwright/test';
import { pages } from './support';

const forbiddenTerms = /\b(olá|oi|hello|hi|estági\w*|estagi\w*|internship|interns?)\b/i;

for (const [locale, path] of Object.entries(pages)) {
  test(`conteúdo ${locale} não usa saudações nem cita estágio`, async ({ page }) => {
    await page.goto(path);
    const text = await page.locator('body').evaluate((body) => body.textContent ?? '');
    expect(text).not.toMatch(forbiddenTerms);
  });

  test(`assuntos do formulário ${locale} não oferecem estágio`, async ({ page }) => {
    await page.goto(path);
    const options = page.locator('select[name="assunto"] option');
    await expect(options.filter({ hasText: /estági|internship/i })).toHaveCount(0);
    await expect(page.locator('select[name="assunto"] option[value="internship"]')).toHaveCount(0);
  });
}
