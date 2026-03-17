import { Page } from '@playwright/test'
import { SERVICE_URL } from '../../config/env-data'
import { OrderPage } from './order-page'
import { mockLogin } from '../mocks/mock-login'

export class LoginPage {
  readonly page: Page
  readonly url: string = SERVICE_URL
  readonly usernameField
  readonly passwordField
  readonly signIn

  constructor(page: Page) {
    this.page = page
    this.usernameField = page.getByTestId('username-input')
    this.passwordField = page.getByTestId('password-input')
    this.signIn = page.getByTestId('signIn-button')
  }

  async open() {
    await this.page.goto(this.url)
  }

  async authorize(username: string, password: string) {
    await mockLogin(this.page)
    await this.open()
    await this.usernameField.fill(username)
    await this.passwordField.fill(password)
    await this.signIn.click()
    return new OrderPage(this.page)
  }
}
