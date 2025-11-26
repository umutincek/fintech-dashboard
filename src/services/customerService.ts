import api from './api';
import type {
    Customer,
    PaginatedResponse,
    CreateCustomerRequest,
    UpdateCustomerRequest
} from '../types';

const ENDPOINT = '/api/customers';

export const customerService = {
  // Customer list and filtering
  getAll: async (params: any) => {
    const response = await api.get<PaginatedResponse<Customer>>(ENDPOINT, { params });
    return response.data;
  },

  // Get customer by ID
  getById: async (id: string) => {
    const response = await api.get<Customer>(`${ENDPOINT}/${id}`);
    return response.data;
  },

  // Create new customer
  create: async (data: CreateCustomerRequest) => {
    const response = await api.post<Customer>(ENDPOINT, data);
    return response.data;
  },

  // Update customer
  update: async (id: string, data: UpdateCustomerRequest) => {
    const response = await api.put<Customer>(`${ENDPOINT}/${id}`, data);
    return response.data;
  },

  // Delete customer
  delete: async (id: string) => {
    await api.delete(`${ENDPOINT}/${id}`);
  },
};