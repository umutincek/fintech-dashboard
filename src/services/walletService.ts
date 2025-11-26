import api from './api';
import type { Wallet } from '../types';

const ENDPOINT = '/api/wallets';

export const walletService = {
  // Wallet details by customer ID
  getByCustomerId: async (customerId: string) => {
    const response = await api.get<Wallet>(`${ENDPOINT}/${customerId}`);
    return response.data;
  },

    // Update customer wallet limits
  updateLimits: async (customerId: string, limits: { dailyLimit: number; monthlyLimit: number }) => {
    const response = await api.patch(`${ENDPOINT}/${customerId}`, limits);
    return response.data;
  }
};