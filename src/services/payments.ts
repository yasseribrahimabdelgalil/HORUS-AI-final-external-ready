export interface PaymentDisplaySettings {
  currency: 'EGP' | 'USD';
  billingMode: 'monthly' | 'yearly';
  methods: string[];
}

export function getDefaultPaymentDisplaySettings(): PaymentDisplaySettings {
  return {
    currency: 'EGP',
    billingMode: 'monthly',
    methods: ['card', 'bank_transfer', 'wallet'],
  };
}
