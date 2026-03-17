import { expect, test } from '@playwright/test'
import { LoginPage } from '../../pages/login-page'

test('Sign in flow with mock', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderPage = await loginPage.authorize('testuser', 'testpassword')
  await expect(orderPage.statusButton).toBeVisible()
})

