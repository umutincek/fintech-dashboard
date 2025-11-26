import React from 'react';
import { Dropdown, type MenuProps, Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { GlobalOutlined, DownOutlined } from '@ant-design/icons';

const items: MenuProps['items'] = [
  {
    key: 'tr',
    label: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span>🇹🇷</span> Türkçe
      </div>
    ),
  },
  {
    key: 'en',
    label: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span>🇬🇧</span> English
      </div>
    ),
  },
];

const HeaderLanguageSelector: React.FC = () => {
  const { i18n } = useTranslation();

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    i18n.changeLanguage(e.key);
  };

  const currentLang = items.find((item) => item?.key === i18n.language) || items[0];

  return (
    <Dropdown menu={{ items, onClick: handleMenuClick }} placement="bottomRight" arrow>
      <Button type="text" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <GlobalOutlined />
        {i18n.language === 'tr' ? 'Türkçe' : 'English'}
        <DownOutlined style={{ fontSize: 10 }} />
      </Button>
    </Dropdown>
  );
};

export default HeaderLanguageSelector;