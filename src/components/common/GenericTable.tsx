import { Table } from 'antd';
import type { TableProps } from 'antd';
import type { PaginationParams } from '../../types';

interface GenericTableProps<T> extends TableProps<T> {
  data: T[];
  loading?: boolean;
  pagination?: PaginationParams & { total: number };
  onPageChange?: (page: number, pageSize: number) => void;
}

// Dynamic generic table component
const GenericTable = <T extends object>({
  data,
  loading,
  pagination,
  onPageChange,
  columns,
  ...rest
}: GenericTableProps<T>) => {
  
  return (
    <Table
      rowKey={(record: any) => record.id || record.key || Math.random()} // Unique key for each row
      dataSource={data}
      columns={columns}
      loading={loading}
      pagination={
        pagination
          ? {
              current: pagination.page,
              pageSize: pagination.pageSize,
              total: pagination.total,
              onChange: onPageChange,
              showSizeChanger: true,
              showTotal: (total) => `Total ${total} items`,
            }
          : false
      }
      scroll={{ x: 'max-content' }} // Horizontal scroll for wide tables
      {...rest}
    />
  );
};

export default GenericTable;