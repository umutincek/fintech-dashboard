import React, { useEffect, useState } from 'react';
import { Button, Tag, message, Modal } from 'antd';
import { PlusOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { customerService } from '../../services/customerService';
import { type Customer, KycStatus, type PaginationParams } from '../../types';
import GenericTable from '../../components/common/GenericTable';
import FilterCard, { type FilterConfig } from '../../components/common/FilterCard';
import ActionMenu from '../../components/common/ActionMenu';
import CustomerFormModal from './CustomerFormModal';
import { formatPhoneWithFlag } from '../../utils/formatters';

const CustomerList: React.FC = () => {
  const { t } = useTranslation();
  
  const [data, setData] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState<PaginationParams & { total: number }>({
    page: 1,
    pageSize: 10,
    total: 0,
  });
  const [filters, setFilters] = useState<any>({});
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const fetchData = async (page = 1, pageSize = 10, currentFilters = filters) => {
    setLoading(true);
    try {
      const response = await customerService.getAll({
        page,
        pageSize,
        ...currentFilters,
      });
      
      setData(response.data);
      setPagination({
        page: response.page,
        pageSize: response.pageSize,
        total: response.total,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(pagination.page, pagination.pageSize);
  }, []);

  const handlePageChange = (page: number, pageSize: number) => {
    fetchData(page, pageSize);
  };

  const handleApplyFilter = (values: any) => {
    const cleanFilters = Object.fromEntries(
        Object.entries(values).filter(([_, v]) => v !== undefined && v !== '')
    );
    setFilters(cleanFilters);
    fetchData(1, pagination.pageSize, cleanFilters);
  };

  const handleClearFilter = () => {
    setFilters({});
    fetchData(1, pagination.pageSize, {});
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: t('common.delete'),
      icon: <ExclamationCircleOutlined />,
      content: t('common.confirmDelete'),
      okText: t('common.yes'),
      okType: 'danger',
      cancelText: t('common.no'),
      onOk: async () => {
        try {
          await customerService.delete(id);
          message.success(t('common.success'));
          fetchData(pagination.page, pagination.pageSize);
        } catch (error) {
          console.error(error);
        }
      },
    });
  };

  const handleEdit = (record: Customer) => {
      setEditingCustomer(record);
      setIsModalVisible(true);
  };

  const handleCreate = () => {
      setEditingCustomer(null);
      setIsModalVisible(true);
  };

  const handleModalSuccess = () => {
      setIsModalVisible(false);
      setEditingCustomer(null);
      fetchData(pagination.page, pagination.pageSize);
  };

  const filterConfig: FilterConfig[] = [
    { name: 'search', type: 'text', placeholder: 'common.search', colSpan: 8 },
    { 
        name: 'kycStatus', 
        type: 'select', 
        placeholder: 'customer.kycStatus',
        colSpan: 8,
        options: Object.values(KycStatus).map(status => ({ label: status, value: status }))
    },
    { 
        name: 'isActive', 
        type: 'boolean', 
        colSpan: 8,
        placeholder: 'customer.isActive' 
    }
  ];

  const columns = [
    { 
        title: t('customer.name'), 
        dataIndex: 'name', 
        key: 'name' 
    },
    { 
        title: t('customer.email'), 
        dataIndex: 'email', 
        key: 'email' 
    },
    { 
        title: t('customer.phone'), 
        dataIndex: 'phone', 
        key: 'phone',
        render: (phone: string) => formatPhoneWithFlag(phone)
    },
    {
        title: t('customer.kycStatus'),
        dataIndex: 'kycStatus',
        key: 'kycStatus',
        render: (status: string) => {
            let color = 'default';
            if (status === 'VERIFIED' || status === 'CONTRACTED') color = 'success';
            if (status === 'UNVERIFIED') color = 'warning';
            return <Tag color={color}>{status}</Tag>;
        }
    },
    {
        title: t('customer.isActive'),
        dataIndex: 'isActive',
        key: 'isActive',
        render: (active: boolean) => (
            <Tag color={active ? 'green' : 'red'}>
                {active ? t('common.yes') : t('common.no')}
            </Tag>
        )
    },
    {
        title: t('common.actions'),
        key: 'actions',
        width: 80,
        render: (_: any, record: Customer) => (
            <ActionMenu 
                onEdit={() => handleEdit(record)}
                onDelete={() => handleDelete(record.id)}
            />
        )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2>{t('menu.customers')}</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
            {t('common.newCustomer')}
        </Button>
      </div>

      <FilterCard 
        filters={filterConfig} 
        onApply={handleApplyFilter} 
        onClear={handleClearFilter}
        loading={loading}
      />

      <GenericTable 
        columns={columns}
        data={data}
        loading={loading}
        pagination={pagination}
        onPageChange={handlePageChange}
      />

      <CustomerFormModal 
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onSuccess={handleModalSuccess}
        initialData={editingCustomer}
      />
    </div>
  );
};

export default CustomerList;