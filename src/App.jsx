import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Users } from './pages/Users';
import { Moderation } from './pages/Moderation';
import { Subscriptions } from './pages/Subscriptions';
import { Activity } from './pages/Activity';
import { Categories } from './pages/Categories';
import { CMS } from './pages/CMS';
import { Notifications } from './pages/Notifications';
import { Support } from './pages/Support';
import { Settings } from './pages/Settings';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="moderation" element={<Moderation />} />
          <Route path="subscriptions" element={<Subscriptions />} />
          <Route path="activity" element={<Activity />} />
          <Route path="categories" element={<Categories />} />
          <Route path="cms" element={<CMS />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="support" element={<Support />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
