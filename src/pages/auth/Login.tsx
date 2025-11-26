import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography, message, Layout } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import HeaderLanguageSelector from '../../components/layout/HeaderLanguageSelector';

const { Title } = Typography;

// Validation Schema
const createLoginSchema = (t: (key: string) => string) => z.object({
  email: z.string().min(1, t('validation.required')).email(t('validation.emailInvalid')),
  password: z.string().min(6, t('validation.min', { min: 6 })),
});

type LoginFormInputs = z.infer<ReturnType<typeof createLoginSchema>>;

const Login: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Schema'yı dinamik dil desteği için component içinde oluşturuyoruz
  const loginSchema = createLoginSchema(t as any);

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormInputs) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      message.success(t('auth.loginSuccess'));
      navigate('/');
    } catch (error: any) {
      console.error(error);
      message.error(t('auth.loginError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout style={{ minHeight: '100vh', justifyContent: 'center', alignItems: 'center', background: '#f0f2f5', position: 'relative' }}>
      {/* Dil Seçici - Sağ Üst Köşe */}
      <div style={{ position: 'absolute', top: 20, right: 20 }}>
        <HeaderLanguageSelector />
      </div>

      <Card style={{ width: 400, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
           <Title level={2}>Fintech Admin</Title>
           <Typography.Text type="secondary">{t('auth.loginTitle')}</Typography.Text>
        </div>

        <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
          <Form.Item
            label={t('auth.email')}
            validateStatus={errors.email ? 'error' : ''}
            help={errors.email?.message}
          >
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <Input {...field} prefix={<UserOutlined />} placeholder="admin@example.com" size="large" />
              )}
            />
          </Form.Item>

          <Form.Item
            label={t('auth.password')}
            validateStatus={errors.password ? 'error' : ''}
            help={errors.password?.message}
          >
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <Input.Password {...field} prefix={<LockOutlined />} placeholder="******" size="large" />
              )}
            />
          </Form.Item>

          <Button type="primary" htmlType="submit" block size="large" loading={loading}>
            {t('auth.loginButton')}
          </Button>
        </Form>
      </Card>
    </Layout>
  );
};

export default Login;