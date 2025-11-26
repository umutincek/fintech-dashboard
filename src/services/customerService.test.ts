import { describe, it, expect, vi, afterEach } from 'vitest';
import { customerService } from './customerService';
import api from './api'; 

// Mock the api module
vi.mock('./api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
    patch: vi.fn(),
  },
}));

describe('customerService', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('getAll calls the correct endpoint with params', async () => {
    const mockResponse = { data: { data: [], total: 0, page: 1, pageSize: 10 } };
    (api.get as any).mockResolvedValue(mockResponse);

    const params = { page: 1, pageSize: 10, search: 'Ahmet' };
    
    const result = await customerService.getAll(params);

    expect(api.get).toHaveBeenCalledWith('/api/customers', { params });
    expect(result).toEqual(mockResponse.data);
  });

  it('create calls POST with correct payload', async () => {
    const mockCustomer = { id: '123', name: 'Test User' };
    (api.post as any).mockResolvedValue({ data: mockCustomer });

    const payload: any = { name: 'Test User', email: 'test@test.com' };
    
    const result = await customerService.create(payload);

    expect(api.post).toHaveBeenCalledWith('/api/customers', payload);
    expect(result).toEqual(mockCustomer);
  });
});