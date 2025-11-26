import api from './api';
import type { Transaction, PaginatedResponse } from '../types';

const ENDPOINT = '/api/transactions';

export const transactionService = {
  // Müşteri işlemlerini listele
  getByCustomerId: async (customerId: string, params: any) => {
    const response = await api.get<PaginatedResponse<Transaction>>(`${ENDPOINT}/${customerId}`, { params });
    return response.data;
  }
};