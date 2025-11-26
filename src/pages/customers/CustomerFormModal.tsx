import React, { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Row, Col, message } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css'; 
import { customerService } from '../../services/customerService';
import type { Customer } from '../../types';

interface CustomerFormModalProps {
  visible: boolean;
  onCancel: () => void;
  onSuccess: () => void;
  initialData?: Customer | null;
}

const CustomerFormModal: React.FC<CustomerFormModalProps> = ({
  visible,
  onCancel,
  onSuccess,
  initialData,
}) => {
  const { t } = useTranslation();
  const [loading, setLoading] = React.useState(false);

  // Schema
  const schema = z.object({
    name: z.string().min(1, t('validation.required')),
    email: z.string().email(t('validation.emailInvalid')),
    // Telefon için minimum karakter kontrolü (ülke kodu dahil)
    phone: z.string().min(8, t('validation.required')), 
    nationalId: z.string().transform((val) => Number(val)).refine((val) => !isNaN(val), t('validation.required')),
    dateOfBirth: z.any().refine((val) => val, t('validation.required')),
    address: z.object({
      country: z.string().min(1, t('validation.required')),
      city: z.string().min(1, t('validation.required')),
      line1: z.string().min(1, t('validation.required')),
      postalCode: z.string().min(1, t('validation.required')),
    }),
  });

  type FormData = z.infer<typeof schema>;

  const { control, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (visible) {
      if (initialData) {
        reset({
            name: initialData.name,
            email: initialData.email,
            phone: initialData.phone, 
            nationalId: String(initialData.nationalId) as any,
            dateOfBirth: dayjs(initialData.dateOfBirth),
            address: initialData.address
        });
      } else {
        reset({
            name: '',
            email: '',
            phone: '', 
            nationalId: '' as any,
            dateOfBirth: null,
            address: { country: '', city: '', line1: '', postalCode: '' }
        });
      }
    }
  }, [visible, initialData, reset]);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const phoneValue = data.phone.startsWith('+') ? data.phone : `+${data.phone}`;

      const formattedData = {
        ...data,
        phone: phoneValue,
        nationalId: Number(data.nationalId),
        dateOfBirth: dayjs(data.dateOfBirth).format('YYYY-MM-DD'),
      };

      if (initialData) {
        await customerService.update(initialData.id, formattedData);
        message.success(t('common.success'));
      } else {
        await customerService.create(formattedData);
        message.success(t('common.success'));
      }
      onSuccess();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={initialData ? t('common.updateCustomer') : t('common.newCustomer')}
      open={visible}
      onCancel={onCancel}
      onOk={handleSubmit(onSubmit)}
      confirmLoading={loading}
      width={700}
      okText={t('common.save')}
      cancelText={t('common.cancel')}
    >
      <Form layout="vertical">
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item label={t('customer.name')} validateStatus={errors.name ? 'error' : ''} help={errors.name?.message}>
              <Controller name="name" control={control} render={({ field }) => <Input {...field} />} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label={t('customer.phone')} validateStatus={errors.phone ? 'error' : ''} help={errors.phone?.message}>
              <Controller
                name="phone"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <PhoneInput
                    country={'tr'} // Default country: Turkey
                    value={value}
                    onChange={phone => onChange(phone)}
                    inputStyle={{ 
                        width: '100%', 
                        height: '32px',
                        borderRadius: '6px',
                        borderColor: errors.phone ? '#ff4d4f' : '#d9d9d9' 
                    }}
                    containerStyle={{ width: '100%' }}
                    enableSearch 
                    disableSearchIcon
                    placeholder={t('customer.phone')}
                  />
                )}
              />
            </Form.Item>
             {/* ---------------------------------- */}
          </Col>
          
          <Col span={12}>
            <Form.Item label={t('customer.email')} validateStatus={errors.email ? 'error' : ''} help={errors.email?.message}>
              <Controller name="email" control={control} render={({ field }) => <Input {...field} />} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label={t('customer.nationalId')} validateStatus={errors.nationalId ? 'error' : ''} help={errors.nationalId?.message}>
              <Controller name="nationalId" control={control} render={({ field }) => <Input {...field} type="number" />} />
            </Form.Item>
          </Col>
           <Col span={12}>
            <Form.Item label={t('customer.dob')} validateStatus={errors.dateOfBirth ? 'error' : ''} help={errors.dateOfBirth?.message as string}>
              <Controller name="dateOfBirth" control={control} render={({ field }) => <DatePicker {...field} style={{ width: '100%' }} format="DD.MM.YYYY" />} />
            </Form.Item>
          </Col>
        </Row>

        <h4 style={{ marginTop: 16, marginBottom: 16 }}>{t('customer.address.title')}</h4>
        
        <Row gutter={16}>
            <Col span={12}>
                <Form.Item label={t('customer.address.country')} validateStatus={errors.address?.country ? 'error' : ''} help={errors.address?.country?.message}>
                    <Controller name="address.country" control={control} render={({ field }) => <Input {...field} />} />
                </Form.Item>
            </Col>
            <Col span={12}>
                <Form.Item label={t('customer.address.city')} validateStatus={errors.address?.city ? 'error' : ''} help={errors.address?.city?.message}>
                    <Controller name="address.city" control={control} render={({ field }) => <Input {...field} />} />
                </Form.Item>
            </Col>
            <Col span={12}>
                <Form.Item label={t('customer.address.postalCode')} validateStatus={errors.address?.postalCode ? 'error' : ''} help={errors.address?.postalCode?.message}>
                    <Controller name="address.postalCode" control={control} render={({ field }) => <Input {...field} />} />
                </Form.Item>
            </Col>
             <Col span={24}>
                <Form.Item label={t('customer.address.line1')} validateStatus={errors.address?.line1 ? 'error' : ''} help={errors.address?.line1?.message}>
                    <Controller name="address.line1" control={control} render={({ field }) => <Input.TextArea {...field} rows={2} />} />
                </Form.Item>
            </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default CustomerFormModal;