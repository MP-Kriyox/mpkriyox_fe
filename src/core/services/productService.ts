import { products } from '@core/data/mock'
import type { Product, ServiceResult } from '@core/types'
import { delay, NotFoundError } from '@core/utils/async'

async function getProducts(): Promise<ServiceResult<Product[]>> {
  await delay()
  return { data: products, error: null }
}

async function getProductBySlug(slug: string): Promise<ServiceResult<Product>> {
  await delay()
  const product = products.find((item) => item.slug === slug)

  if (!product) {
    return {
      data: null,
      error: new NotFoundError(`Product not found: ${slug}`).message,
    }
  }

  return { data: product, error: null }
}

async function getFeaturedProducts(): Promise<ServiceResult<Product[]>> {
  await delay(200)
  return { data: products.slice(0, 3), error: null }
}

export const productService = {
  getProducts,
  getProductBySlug,
  getFeaturedProducts,
}
