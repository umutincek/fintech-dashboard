import React, { useState, useContext } from 'react';
import { Layout, Menu, Button, theme, Avatar, Space, Switch } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  DashboardOutlined,
  WalletOutlined,
  SwapOutlined,
  LogoutOutlined,
  TeamOutlined,
  BulbOutlined,
  BulbFilled
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import HeaderLanguageSelector from './HeaderLanguageSelector';
import { ThemeContext } from '../../App';

const { Header, Sider, Content } = Layout;

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { token } = theme.useToken();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { logout, user } = useAuth();
  
  // Theme Context verilerini al
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: t('menu.dashboard'),
    },
    {
      key: '/customers',
      icon: <TeamOutlined />,
      label: t('menu.customers'),
    },
    {
      key: '/wallets',
      icon: <WalletOutlined />,
      label: t('menu.wallets'),
    },
    {
      key: '/transactions',
      icon: <SwapOutlined />,
      label: t('menu.transactions'),
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed} breakpoint="lg" onBreakpoint={(broken) => { if (broken) setCollapsed(true); }}>
        <div style={{ height: 64, margin: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: 18, background: 'rgba(255, 255, 255, 0.2)', borderRadius: 6 }}>
           {collapsed ? 'FT' : 'Fintech'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          onClick={({ key }) => navigate(key)}
          items={menuItems}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: '0 24px', background: token.colorBgContainer, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: '16px', width: 64, height: 64 }}
          />
          
          <Space size="middle">
             {/* Dark Mode Switch */}
             <Switch 
                checkedChildren={<BulbFilled />} 
                unCheckedChildren={<BulbOutlined />} 
                checked={isDarkMode}
                onChange={toggleTheme}
             />
             
             <HeaderLanguageSelector />
             
             <Space>
                <Avatar icon={<UserOutlined />} />
                <span style={{ display: 'none', fontWeight: 500 }}>{user?.email}</span>
             </Space>
             <Button type="text" icon={<LogoutOutlined />} onClick={handleLogout} danger>
                {t('auth.logout')}
             </Button>
          </Space>
        </Header>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: token.colorBgContainer,
            borderRadius: token.borderRadiusLG,
            overflowY: 'auto'
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;