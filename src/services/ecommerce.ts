export interface EcommerceConnectorSettings {
  provider: 'shopify' | 'woocommerce' | 'salla' | 'zid' | 'amazon_seller' | 'custom';
  storeUrl?: string;
  storeId?: string;
  region?: string;
}

export interface EcommerceProductRecord {
  id: string;
  title: string;
  sku?: string;
  price: number;
  quantitySold?: number;
  revenue?: number;
}

export async function fetchEcommerceProducts(_settings: EcommerceConnectorSettings): Promise<EcommerceProductRecord[]> {
  return [
    { id: 'p-1', title: 'Starter Product', price: 99, quantitySold: 12, revenue: 1188 },
    { id: 'p-2', title: 'Premium Product', price: 249, quantitySold: 6, revenue: 1494 },
  ];
}
