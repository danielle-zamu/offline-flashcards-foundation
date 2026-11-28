import { expect, test } from '@playwright/test'

test('loads the shell and navigates through a foundation route', async ({ page }) => {
  await page.goto('./#/')
  await expect(page.getByRole('heading', { name: 'Your study space is ready.' })).toBeVisible()
  await page.getByRole('link', { name: 'Library' }).click()
  await expect(page.getByRole('heading', { name: 'Folders' })).toBeVisible()
})

test('provides a web app manifest', async ({ page }) => {
  await page.goto('./#/')
  const manifestHref = await page.locator('link[rel="manifest"]').getAttribute('href')
  expect(manifestHref).toBeTruthy()
})
