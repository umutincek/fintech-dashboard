import React, { useEffect, useState } from 'react';
import { Drawer, Tag } from 'antd';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import { transactionService } from '../../services/transactionService';
import { type Transaction, TransactionType, TransferDirection } from '../../types';
import GenericTable from '../../components/common/GenericTable';
import FilterCard, { type FilterConfig } from '../../components/common/FilterCard';

interface TransactionDrawerProps {
  customerId: string | null;
  customerName?: string;
  visible: boolean;
  onClose: () => void;
}

const TransactionDrawer: React.FC<TransactionDrawerProps> = ({ customerId, customerName, visible, onClose }) => {
  const { t } = useTranslation();
  const [data, setData] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 10, total: 0 });
  const [filters, setFilters] = useState({});

  useEffect(() => {
    if (visible && customerId) {
      fetchTransactions(1, 10, {});
    } else {
      setData([]);
      setFilters({});
    }
  }, [visible, customerId]);

  const fetchTransactions = async (page: number, pageSize: number, currentFilters: any) => {
    if (!customerId) return;
    setLoading(true);
    try {
      const response = await transactionService.getByCustomerId(customerId, {
        page,
        pageSize,
        ...currentFilters
      });
      setData(response.data);
      setPagination({ page: response.page, pageSize: response.pageSize, total: response.total });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filterConfig: FilterConfig[] = [
    { 
        name: 'type', 
        type: 'select', 
        placeholder: 'transaction.type',
        colSpan: 12,
        options: Object.values(TransactionType).map(v => ({ label: v, value: v }))
    },
    { 
        name: 'transferDirection', 
        type: 'select', 
        placeholder: 'transaction.direction',
        colSpan: 12,
        options: Object.values(TransferDirection).map(v => ({ label: v, value: v }))
    },
    { 
        name: 'currency', 
        type: 'select', 
        placeholder: 'wallet.currency',
        colSpan: 12,
        options: [
            { label: 'TRY', value: 'TRY' },
            { label: 'USD', value: 'USD' },
            { label: 'EUR', value: 'EUR' }
        ]
    },
    { 
        name: 'dateRange', 
        type: 'dateRange', 
        colSpan: 12,
    },
  ];

  const columns = [
    { 
      title: t('transaction.date'), 
      dataIndex: 'createdAt', 
      key: 'createdAt',
      render: (date: string) => dayjs(date).format('DD.MM.YYYY HH:mm')
    },
    { 
        title: t('transaction.type'), 
        dataIndex: 'type', 
        key: 'type',
        render: (type: string) => <Tag color={type === 'CREDIT' ? 'blue' : 'orange'}>{type}</Tag>
    },
    { 
        title: t('transaction.direction'), 
        dataIndex: 'transferDirection', 
        key: 'direction',
        render: (dir: string) => <Tag color={dir === 'INCOMING' ? 'green' : 'red'}>{dir}</Tag>
    },
    { 
        title: t('transaction.amount'), 
        dataIndex: 'amount', 
        key: 'amount',
        render: (val: number, record: Transaction) => (
            <span style={{ color: record.transferDirection === 'INCOMING' ? 'green' : 'red', fontWeight: 'bold' }}>
                {record.transferDirection === 'INCOMING' ? '+' : '-'}{val} {record.currency}
            </span>
        )
    },
    { title: t('transaction.description'), dataIndex: 'description', key: 'desc' }
  ];

  return (
    <Drawer
      title={`${t('menu.transactions')} - ${customerName || ''}`}
      width={900}
      onClose={onClose}
      open={visible}
    >
      <FilterCard 
        filters={filterConfig}
        onApply={(vals) => { 
            const apiFilters = { ...vals };
            if (vals.dateRange && vals.dateRange.length === 2) {
                apiFilters.from = vals.dateRange[0].startOf('day').toISOString();
                apiFilters.to = vals.dateRange[1].endOf('day').toISOString();
                delete apiFilters.dateRange;
            }
            setFilters(apiFilters); 
            fetchTransactions(1, 10, apiFilters); 
        }}
        onClear={() => { setFilters({}); fetchTransactions(1, 10, {}); }}
      />
      
      <GenericTable 
        columns={columns}
        data={data}
        loading={loading}
        pagination={pagination}
        onPageChange={(p, ps) => fetchTransactions(p, ps, filters)}
      />
    </Drawer>
  );
};

export default TransactionDrawer;