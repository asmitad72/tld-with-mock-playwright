import { expect, Page } from '@playwright/test'
import { StatusPage } from './status-page'

export class OrderPage {
  readonly page: Page
  readonly statusButton
  readonly nameInput
  readonly phoneInput
  readonly commentInput
  readonly orderButton
  readonly orderPopup
  readonly orderPopupOkButton
  readonly searchPopup
  readonly searchInput
  readonly searchSubmitButton

  constructor(page: Page) {
    this.page = page
    this.statusButton = page.getByTestId('openStatusPopup-button')
    this.nameInput = page.getByTestId('username-input')
    this.phoneInput = page.getByTestId('phone-input')
    this.commentInput = page.getByTestId('comment-input')
    this.orderButton = page.getByTestId('createOrder-button')
    this.orderPopup = page.getByTestId('orderSuccessfullyCreated-popup')
    this.orderPopupOkButton = page.getByTestId('orderSuccessfullyCreated-popup-ok-button')
    this.searchPopup = page.getByTestId('searchOrder-popup')
    this.searchInput = page.getByTestId('searchOrder-input')
    this.searchSubmitButton = page.getByTestId('searchOrder-submitButton')
  }

  async createOrder(name: string, phone: string, comment: string) {
    await this.nameInput.fill(name)
    await this.phoneInput.fill(phone)
    await this.commentInput.fill(comment)
    await this.orderButton.click()
    await expect(this.orderPopupOkButton).toBeVisible()
  }

  async confirmOrderCreation() {
    await this.orderPopupOkButton.click()
  }

  async searchOrder(trackingCode: string) {
    await this.statusButton.click()
    await this.searchInput.fill(trackingCode)
    await this.searchSubmitButton.click()
    return new StatusPage(this.page)
  }
}
