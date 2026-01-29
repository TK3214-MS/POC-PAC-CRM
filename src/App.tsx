import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Spinner } from '@fluentui/react-components';
import Layout from './components/Layout';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const AccountList = lazy(() => import('./pages/AccountList'));
const AccountDetail = lazy(() => import('./pages/AccountDetail'));
const Contacts = lazy(() => import('./pages/Contacts'));
const Opportunities = lazy(() => import('./pages/Opportunities'));
const Quotes = lazy(() => import('./pages/Quotes'));
const Activities = lazy(() => import('./pages/Activities'));
const Forecast = lazy(() => import('./pages/Forecast'));
const Reports = lazy(() => import('./pages/Reports'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <HashRouter>
      <Suspense 
        fallback={
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100vh' 
          }}>
            <Spinner size="large" label="読み込み中..." />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="accounts" element={<AccountList />} />
            <Route path="accounts/:id" element={<AccountDetail />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="opportunities" element={<Opportunities />} />
            <Route path="quotes" element={<Quotes />} />
            <Route path="activities" element={<Activities />} />
            <Route path="forecast" element={<Forecast />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </Suspense>
    </HashRouter>
  );
}

export default App;
