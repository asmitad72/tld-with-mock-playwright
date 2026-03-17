import { Page } from '@playwright/test'

export class StatusPage {
  readonly page: Page
  readonly orderNotFoundContainer
  readonly orderName
  readonly orderPhone
  readonly orderComment

  constructor(page: Page) {
    this.page = page
    this.orderNotFoundContainer = page.getByTestId('orderNotFound-container')
    this.orderName = page.getByTestId('order-item-0')
    this.orderPhone = page.getByTestId('order-item-1')
    this.orderComment = page.getByTestId('order-item-2')
  }

  statusItem(index: number) {
    return this.page.getByTestId(`status-item-${index}`)
  }

  get openStatus() {
    return this.statusItem(0)
  }

  get acceptedStatus() {
    return this.statusItem(1)
  }

  get inProgressStatus() {
    return this.statusItem(2)
  }

  get deliveredStatus() {
    return this.statusItem(3)
  }
}
