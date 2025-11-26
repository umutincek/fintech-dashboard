import React from 'react';
import { Dropdown, Button, type MenuProps } from 'antd';
import { MoreOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

interface ActionMenuProps {
  onEdit?: () => void;
  onDelete?: () => void;
  loading?: boolean;
}

const ActionMenu: React.FC<ActionMenuProps> = ({ onEdit, onDelete, loading }) => {
  const { t } = useTranslation();

  const items: MenuProps['items'] = [];

  if (onEdit) {
    items.push({
      key: 'edit',
      label: t('common.edit'),
      icon: <EditOutlined />,
      onClick: onEdit,
    });
  }

  if (onDelete) {
    items.push({
      key: 'delete',
      danger: true,
      label: t('common.delete'),
      icon: <DeleteOutlined />,
      onClick: onDelete,
    });
  }

  if (items.length === 0) return null;

  return (
    <Dropdown menu={{ items }} trigger={['click']}>
      <Button type="text" icon={<MoreOutlined />} loading={loading} />
    </Dropdown>
  );
};

export default ActionMenu;