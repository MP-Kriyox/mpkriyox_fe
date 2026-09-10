import { useCallback } from 'react'
import { productService } from '@core/services'
import { useAsyncResource } from '@/hooks/useAsyncResource'

export function useProducts() {
  return useAsyncResource(
    useCallback(() => productService.getProducts(), []),
  )
}

export function useFeaturedProducts() {
  return useAsyncResource(
    useCallback(() => productService.getFeaturedProducts(), []),
  )
}

export function useProduct(slug: string | undefined) {
  return useAsyncResource(
    useCallback(() => {
      if (!slug) {
        return Promise.resolve({
          data: null,
          error: 'Product slug is missing.',
        })
      }
      return productService.getProductBySlug(slug)
    }, [slug]),
    [slug],
  )
}
