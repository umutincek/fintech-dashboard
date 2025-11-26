import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import trTR from 'antd/locale/tr_TR'; 
import enUS from 'antd/locale/en_US'; 
import { useTranslation } from 'react-i18next';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';
import Login from './pages/auth/Login';
import CustomerList from './pages/customers/CustomerList';
import WalletPage from './pages/wallets/WalletPage';
import TransactionPage from './pages/transactions/TransactionPage';
import Dashboard from './pages/dashboard/Dashboard';

export const ThemeContext = React.createContext({
  isDarkMode: false,
  toggleTheme: () => {},
});

function App() {
  const { i18n } = useTranslation();
  const [isDarkMode, setIsDarkMode] = useState(false); // Dark mode state

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Ant Design Locale ayarı
  const getAntdLocale = () => {
    return i18n.language === 'tr' ? trTR : enUS;
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      <ConfigProvider 
        locale={getAntdLocale()}
        theme={{
          algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
          token: {
             colorPrimary: '#1890ff',
          }
        }}
      >
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />

              {/* Protected Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/" element={<MainLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="customers" element={<CustomerList />} />
                  <Route path="wallets" element={<WalletPage />} />
                  <Route path="transactions" element={<TransactionPage />} />
                </Route>
              </Route>

              {/* Unknown route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}

export default App;