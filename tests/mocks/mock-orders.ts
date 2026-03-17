import { Page } from '@playwright/test'

export type OrderStatus = 'OPEN' | 'ACCEPTED' | 'INPROGRESS' | 'DELIVERED'

interface OrderData {
  id: number
  customerName: string
  customerPhone: string
  comment: string
  status: OrderStatus
}

const defaultOrderData: OrderData = {
  id: 12345,
  customerName: 'Test Order',
  customerPhone: '123456',
  comment: 'test comment',
  status: 'OPEN',
}

export async function mockOrdersList(page: Page) {
  await page.route('**/orders', async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({ json: [], status: 200 })
    } else {
      await route.fallback()
    }
  })
}

export async function mockOrderCreation(page: Page, trackingCode: number = 12345) {
  await page.route('**/orders', async (route) => {
    if (route.request().method() === 'POST') {
      await route.fulfill({ json: { id: trackingCode }, status: 200 })
    } else {
      await route.fallback()
    }
  })
}

export async function mockOrderSearch(
  page: Page,
  status: OrderStatus,
  orderData?: Partial<OrderData>,
) {
  const data: OrderData = { ...defaultOrderData, status, ...orderData }
  await page.route('**/orders/*', async (route) => {
    await route.fulfill({ json: data, status: 200 })
  })
}

export async function mockOrderNotFound(page: Page) {
  await page.route('**/orders/*', async (route) => {
    await route.fulfill({ status: 404, json: { message: 'Not found' } })
  })
}
