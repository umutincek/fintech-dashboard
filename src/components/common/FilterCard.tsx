import React from 'react';
import { Card, Form, Input, Select, Button, Row, Col, DatePicker } from 'antd';
import { useTranslation } from 'react-i18next';
import { SearchOutlined, ClearOutlined } from '@ant-design/icons';

const { RangePicker } = DatePicker;

export interface FilterConfig {
  name: string;
  label?: string;
  type: 'text' | 'select' | 'date' | 'boolean' | 'dateRange'; 
  placeholder?: string;
  options?: { label: string; value: any }[];
  colSpan?: number;
}

interface FilterCardProps {
  filters: FilterConfig[];
  onApply: (values: any) => void;
  onClear: () => void;
  loading?: boolean;
}

const FilterCard: React.FC<FilterCardProps> = ({ filters, onApply, onClear, loading }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();

  const handleClear = () => {
    form.resetFields();
    onClear();
  };

  return (
    <Card style={{ marginBottom: 24 }} bordered={false}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onApply}
      >
        <Row gutter={[16, 16]}>
          {filters.map((field) => (
            <Col xs={24} sm={12} md={8} lg={field.colSpan || 6} key={field.name}>
              <Form.Item
                name={field.name}
                label={field.label ? t(field.label) : ''}
                style={{ marginBottom: 0 }}
              >
                {field.type === 'text' && (
                  <Input placeholder={field.placeholder ? t(field.placeholder) : ''} allowClear />
                )}
                
                {field.type === 'select' && (
                  <Select
                    placeholder={field.placeholder ? t(field.placeholder) : ''}
                    allowClear
                    options={field.options}
                  />
                )}

                {field.type === 'date' && (
                  <DatePicker 
                    style={{ width: '100%' }} 
                    placeholder={field.placeholder ? t(field.placeholder) : ''} 
                  />
                )}

                {field.type === 'dateRange' && (
                  <RangePicker 
                    style={{ width: '100%' }} 
                  />
                )}

                {field.type === 'boolean' && (
                   <Select
                    placeholder={field.placeholder ? t(field.placeholder) : ''}
                    allowClear
                    options={[
                        { label: t('common.yes'), value: 'true' },
                        { label: t('common.no'), value: 'false' }
                    ]}
                  />
                )}
              </Form.Item>
            </Col>
          ))}
          
          <Col xs={24} style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', marginTop: 16 }}>
             <Button onClick={handleClear} icon={<ClearOutlined />} style={{ marginRight: 8 }}>
               {t('common.clear')}
             </Button>
             <Button type="primary" htmlType="submit" icon={<SearchOutlined />} loading={loading}>
               {t('common.apply')}
             </Button>
          </Col>
        </Row>
      </Form>
    </Card>
  );
};

export default FilterCard;