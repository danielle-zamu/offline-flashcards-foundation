import { expect, test } from '@playwright/test'

test('loads the shell and navigates through a foundation route', async ({ page }) => {
  await page.goto('./#/')
  await expect(page.getByRole('heading', { name: 'Test local persistence safely.' })).toBeVisible()
  await page.getByRole('link', { name: 'Library', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Folders' })).toBeVisible()
})

test('provides a web app manifest', async ({ page }) => {
  await page.goto('./#/')
  const manifestHref = await page.locator('link[rel="manifest"]').getAttribute('href')
  expect(manifestHref).toBeTruthy()
})

test('persists the prototype record across reload', async ({ page }) => {
  const value = `Playwright persistence ${Date.now()}`
  await page.goto('./#/architecture-validation')
  await page.getByLabel('Recognizable test value').fill(value)
  await page.getByRole('button', { name: 'Write Test Record' }).click()
  await expect(page.getByText(value)).toBeVisible()

  await page.reload()
  await page.getByRole('button', { name: 'Read Stored Record' }).click()
  await expect(page.getByText(value)).toBeVisible()

  await page.getByRole('button', { name: 'Delete Test Record' }).click()
  await page.getByRole('button', { name: 'Read Stored Record' }).click()
  await expect(page.getByText('No prototype record is currently stored.').last()).toBeVisible()
})
