import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, Button, Statistic, Row, Col, Card, message, Divider } from 'antd';
import { useTranslation } from 'react-i18next';
import { NumericFormat } from 'react-number-format';
import type { Wallet } from '../../types';
import { walletService } from '../../services/walletService';

interface WalletModalProps {
  customerId: string | null;
  visible: boolean;
  onCancel: () => void;
}

const CurrencyInput = ({ value, onChange, currency, ...props }: any) => {
  return (
    <NumericFormat
      {...props}
      value={value}
      customInput={Input}
      thousandSeparator="."
      decimalSeparator=","
      decimalScale={2}
      suffix={` ${currency}`}
      allowNegative={false}
      onValueChange={(values) => {
        onChange(values.floatValue);
      }}
    />
  );
};

const WalletModal: React.FC<WalletModalProps> = ({ customerId, visible, onCancel }) => {
  const { t } = useTranslation();
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible && customerId) {
      fetchWallet();
    } else {
      setWallet(null);
      form.resetFields();
    }
  }, [visible, customerId]);

  const fetchWallet = async () => {
    if (!customerId) return;
    setLoading(true);
    try {
      const data = await walletService.getByCustomerId(customerId);
      setWallet(data);
      form.setFieldsValue({
        dailyLimit: data.dailyLimit,
        monthlyLimit: data.monthlyLimit,
      });
    } catch (error) {
      console.error(error);
      onCancel();
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateLimits = async (values: any) => {
    if (!customerId) return;
    setUpdating(true);
    try {
      await walletService.updateLimits(customerId, {
        dailyLimit: values.dailyLimit,
        monthlyLimit: values.monthlyLimit,
      });
      message.success(t('common.success'));
      fetchWallet(); 
    } catch (error) {
      console.error(error);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <Modal
      title={t('menu.wallets')}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={600}
    >
      {loading && <p>{t('common.loading')}</p>}
      
      {!loading && wallet && (
        <>
          <Card style={{ background: '#f0f2f5', marginBottom: 24 }}>
            <Row gutter={16} style={{ textAlign: 'center' }}>
              <Col span={24}>
                <Statistic 
                  title={t('wallet.balance')} 
                  value={wallet.balance} 
                  precision={2} 
                  suffix={wallet.currency} 
                  valueStyle={{ color: '#3f8600', fontWeight: 'bold' }}
                />
              </Col>
            </Row>
          </Card>

          <Divider>{t('common.updateLimits')}</Divider>

          <Form
            form={form}
            layout="vertical"
            onFinish={handleUpdateLimits}
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item 
                  label={t('wallet.dailyLimit')} 
                  name="dailyLimit"
                  rules={[{ required: true, message: t('validation.required') }]}
                >
                  <CurrencyInput currency={wallet.currency} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item 
                  label={t('wallet.monthlyLimit')} 
                  name="monthlyLimit"
                  rules={[{ required: true, message: t('validation.required') }]}
                >
                  <CurrencyInput currency={wallet.currency} />
                </Form.Item>
              </Col>
            </Row>

            <div style={{ textAlign: 'right' }}>
              <Button onClick={onCancel} style={{ marginRight: 8 }}>
                {t('common.cancel')}
              </Button>
              <Button type="primary" htmlType="submit" loading={updating}>
                {t('common.save')}
              </Button>
            </div>
          </Form>
        </>
      )}
    </Modal>
  );
};

export default WalletModal;