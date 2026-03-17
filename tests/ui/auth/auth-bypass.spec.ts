import { expect, test } from '@playwright/test'
import { SERVICE_URL } from '../../../config/env-data'
import {
  mockOrderCreation,
  mockOrderNotFound,
  mockOrderSearch,
  mockOrdersList,
  OrderStatus,
} from '../../mocks/mock-orders'
import { OrderPage } from '../../pages/order-page'
import { getBackgroundColor, STATUS_COLORS } from '../../utils/color-validator'
import { fakeJwt } from '../../utils/jwt-generator'

let fakeJwtValue: string

test.beforeAll(async () => {
  fakeJwtValue = fakeJwt()
})

test.beforeEach(async ({ context }) => {
  await context.addInitScript((token) => {
    localStorage.setItem('jwt', token)
  }, fakeJwtValue)
})

test('validate order creation page', async ({ page }) => {
  await mockOrdersList(page)
  await page.goto(SERVICE_URL)
  const orderPage = new OrderPage(page)
  await expect(orderPage.statusButton).toBeVisible()
})

test('create order and verify popup', async ({ page }) => {
  await mockOrdersList(page)
  await mockOrderCreation(page, 99999)
  await page.goto(SERVICE_URL)

  const orderPage = new OrderPage(page)
  await orderPage.createOrder('TestOrder', '123456', 'test comment')
  await expect(orderPage.orderPopup).toContainText('Tracking code: 99999')
  await orderPage.confirmOrderCreation()
})

const statuses: { status: OrderStatus; activeIndex: number; label: string }[] = [
  { status: 'OPEN', activeIndex: 0, label: 'Order has been created' },
  { status: 'ACCEPTED', activeIndex: 1, label: 'Order picked up by courier' },
  { status: 'INPROGRESS', activeIndex: 2, label: 'Order is being delivered' },
  { status: 'DELIVERED', activeIndex: 3, label: 'Order has been delivered' },
]

for (const { status, activeIndex, label } of statuses) {
  test(`search order with status ${status}`, async ({ page }) => {
    await mockOrdersList(page)
    await mockOrderSearch(page, status, { id: 12345 })
    await page.goto(SERVICE_URL)

    const orderPage = new OrderPage(page)
    const statusPage = await orderPage.searchOrder('12345')

    await expect(statusPage.statusItem(activeIndex)).toContainText(label)

    const activeStatusSpan = statusPage.statusItem(activeIndex).locator('.status-list__status')
    await expect(activeStatusSpan).toHaveClass(/status-list__status_active/)
    expect(await getBackgroundColor(activeStatusSpan)).toBe(STATUS_COLORS.YELLOW)
  })
}

test('search order not found', async ({ page }) => {
  await mockOrdersList(page)
  await mockOrderNotFound(page)
  await page.goto(SERVICE_URL)

  const orderPage = new OrderPage(page)
  const statusPage = await orderPage.searchOrder('00000')

  await expect(statusPage.orderNotFoundContainer).toBeVisible()
})
