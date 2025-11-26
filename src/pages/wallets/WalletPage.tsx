import React, { useEffect, useState } from 'react';
import { Button, Tooltip } from 'antd';
import { WalletOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { customerService } from '../../services/customerService';
import type { Customer } from '../../types';
import GenericTable from '../../components/common/GenericTable';
import FilterCard from '../../components/common/FilterCard';
import WalletModal from './WalletModal';

const WalletPage: React.FC = () => {
  const { t } = useTranslation();
  const [data, setData] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 10, total: 0 });
  
  // Modal State
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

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

  const handleOpenWallet = (customerId: string) => {
    setSelectedCustomerId(customerId);
    setIsModalVisible(true);
  };

  const columns = [
    { title: t('customer.name'), dataIndex: 'name', key: 'name' },
    { title: t('customer.email'), dataIndex: 'email', key: 'email' },
    { title: t('wallet.walletNumber'), dataIndex: 'walletNumber', key: 'walletNumber' },
    {
      title: t('common.actions'),
      key: 'actions',
      render: (_: any, record: Customer) => (
        <Tooltip title={t('menu.wallets')}>
          <Button 
            icon={<WalletOutlined />} 
            onClick={() => handleOpenWallet(record.id)} 
            type="primary" 
            ghost 
          >
            {t('common.actions')}
          </Button>
        </Tooltip>
      )
    }
  ];

  return (
    <div>
      <h2>{t('menu.wallets')}</h2>
      
      {/* Search Filter */}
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

      <WalletModal 
        visible={isModalVisible}
        customerId={selectedCustomerId}
        onCancel={() => setIsModalVisible(false)}
      />
    </div>
  );
};

export default WalletPage;