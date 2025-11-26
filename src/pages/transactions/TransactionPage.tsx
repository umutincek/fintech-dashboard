import React, { useEffect, useState } from 'react';
import { Button } from 'antd';
import { HistoryOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { customerService } from '../../services/customerService';
import type { Customer } from '../../types';
import GenericTable from '../../components/common/GenericTable';
import FilterCard from '../../components/common/FilterCard';
import TransactionDrawer from './TransactionDrawer';

const TransactionPage: React.FC = () => {
  const { t } = useTranslation();
  const [data, setData] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 10, total: 0 });
  
  // Drawer State
  const [selectedCustomer, setSelectedCustomer] = useState<{id: string, name: string} | null>(null);
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);

  const fetchData = async (page = 1, pageSize = 10, filters = {}) => {
    setLoading(true);
    try {
      const response = await customerService.getAll({ page, pageSize, ...filters });
      setData(response.data);
      setPagination({ page: response.page, pageSize: response.pageSize, total: response.total });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenTransactions = (customer: Customer) => {
    setSelectedCustomer({ id: customer.id, name: customer.name });
    setIsDrawerVisible(true);
  };

  const columns = [
    { title: t('customer.name'), dataIndex: 'name', key: 'name' },
    { title: t('wallet.walletNumber'), dataIndex: 'walletNumber', key: 'walletNumber' },
    {
      title: t('common.actions'),
      key: 'actions',
      render: (_: any, record: Customer) => (
        <Button 
          icon={<HistoryOutlined />} 
          onClick={() => handleOpenTransactions(record)}
        >
          {t('menu.transactions')}
        </Button>
      )
    }
  ];

  return (
    <div>
      <h2>{t('menu.transactions')}</h2>
      
      <FilterCard 
        filters={[{ name: 'search', type: 'text', placeholder: 'common.search', colSpan: 12 }]}
        onApply={(filters) => fetchData(1, pagination.pageSize, filters)}
        onClear={() => fetchData(1, pagination.pageSize)}
      />

      <GenericTable 
        columns={columns}
        data={data}
        loading={loading}
        pagination={pagination}
        onPageChange={(p, ps) => fetchData(p, ps)}
      />

      <TransactionDrawer 
        visible={isDrawerVisible}
        customerId={selectedCustomer?.id || null}
        customerName={selectedCustomer?.name}
        onClose={() => setIsDrawerVisible(false)}
      />
    </div>
  );
};

export default TransactionPage;