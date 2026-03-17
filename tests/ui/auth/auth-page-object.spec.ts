import { expect, test } from '@playwright/test'
import { LoginPage } from '../../pages/login-page'
import { getBackgroundColor, STATUS_COLORS } from '../../utils/color-validator'

test('auth flow with mock and page objects', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderPage = await loginPage.authorize('hello', '12345678')
  await expect(orderPage.statusButton).toBeVisible()
  expect(await getBackgroundColor(orderPage.statusButton)).toBe(STATUS_COLORS.YELLOW)
})
