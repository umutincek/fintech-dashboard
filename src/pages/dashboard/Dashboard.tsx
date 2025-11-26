import React from 'react';
import { Card, Row, Col, Statistic, Typography } from 'antd';
import { TeamOutlined, WalletOutlined, SwapOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const cards = [
    {
      title: t('menu.customers'),
      icon: <TeamOutlined style={{ fontSize: '32px', color: '#1890ff' }} />,
      desc: t('menu.customersDesc'),
      path: '/customers',
      color: '#e6f7ff',
    },
    {
      title: t('menu.wallets'),
      icon: <WalletOutlined style={{ fontSize: '32px', color: '#52c41a' }} />,
      desc: t('menu.walletsDesc'),
      path: '/wallets',
      color: '#f6ffed',
    },
    {
      title: t('menu.transactions'),
      icon: <SwapOutlined style={{ fontSize: '32px', color: '#722ed1' }} />,
      desc: t('menu.transactionsDesc'),
      path: '/transactions',
      color: '#f9f0ff',
    },
  ];

  return (
    <div>
      <Title level={2} style={{ marginBottom: 24 }}>{t('menu.dashboard')}</Title>
      
      <Row gutter={[24, 24]}>
        {cards.map((item) => (
          <Col xs={24} sm={12} lg={8} key={item.path}>
            <Card
              hoverable
              onClick={() => navigate(item.path)}
              style={{ cursor: 'pointer', borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
              bodyStyle={{ padding: 24 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ 
                    padding: 12, 
                    borderRadius: '50%', 
                    background: item.color, 
                    marginRight: 16,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                  {item.icon}
                </div>
                <div>
                  <Title level={4} style={{ margin: 0 }}>{item.title}</Title>
                  <div style={{ color: '#8c8c8c' }}>{item.desc}</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', color: '#1890ff', marginTop: 12 }}>
                 Git <ArrowRightOutlined style={{ marginLeft: 8 }} />
              </div>
            </Card>
          </Col>
        ))}
      </Row>
      
    </div>
  );
};

export default Dashboard;