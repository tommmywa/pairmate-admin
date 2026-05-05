import React, { useState } from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { clickTrendsData, clickMetrics } from '../utils/mockData';
import { MessageCircle, Send, MousePointerClick } from 'lucide-react';
import styles from './Activity.module.css';

const RANGES = [
  { key: '7d',  label: '7 days' },
  { key: '1m',  label: '1 month' },
  { key: '3m',  label: '3 months' },
  { key: '12m', label: '12 months' },
];

const chartTitles = {
  '7d':  'Outbound Click Trends (Last 7 Days)',
  '1m':  'Outbound Click Trends (Last Month)',
  '3m':  'Outbound Click Trends (Last 3 Months)',
  '12m': 'Outbound Click Trends (Last 12 Months)',
};

export const Activity = () => {
  const [range, setRange] = useState('7d');

  const metrics = clickMetrics[range];
  const chartData = clickTrendsData[range];

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Activity & Engagement</h1>
          <p className={styles.pageSubtitle}>Monitor outbound contact clicks and platform engagement.</p>
        </div>

        <div className={styles.rangeGroup}>
          {RANGES.map(({ key, label }) => (
            <button
              key={key}
              className={`${styles.rangeBtn} ${range === key ? styles.rangeBtnActive : ''}`}
              onClick={() => setRange(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.metricsGrid}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className={styles.iconCircle} style={{ backgroundColor: 'rgba(37, 211, 102, 0.1)' }}>
              <MessageCircle size={22} color="#25D366" />
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>WhatsApp Clicks</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{metrics.whatsapp.toLocaleString()}</div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className={styles.iconCircle} style={{ backgroundColor: 'rgba(0, 136, 204, 0.1)' }}>
              <Send size={22} color="#0088cc" />
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Telegram Clicks</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{metrics.telegram.toLocaleString()}</div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className={styles.iconCircle} style={{ backgroundColor: 'var(--accent-blue-light)' }}>
              <MousePointerClick size={22} color="white" />
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Average CTR</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{metrics.ctr}</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title={chartTitles[range]} />
        <CardContent className={styles.chartContainer}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorWa" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#25D366" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#25D366" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorTg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0088cc" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0088cc" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="whatsapp" stroke="#25D366" fillOpacity={1} fill="url(#colorWa)" />
              <Area type="monotone" dataKey="telegram" stroke="#0088cc" fillOpacity={1} fill="url(#colorTg)" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};
