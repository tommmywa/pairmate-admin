import React from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { kpiData, growthData, funnelData, categoriesData, recentActivity } from '../utils/mockData';
import { Users, AlertTriangle, ShieldX, CheckCircle2 } from 'lucide-react';
import styles from './Dashboard.module.css';

const CATEGORY_COLORS = ['#55DDE0', '#7B6FF0', '#F4B000', '#05B169', '#a8acb3'];

const CategoryDistribution = ({ data }) => {
  const max = Math.max(...data.map(d => d.value));
  return (
    <div className={styles.categoryList}>
      {data.map((item, i) => (
        <div key={item.name} className={styles.categoryRow}>
          <div className={styles.categoryMeta}>
            <span className={styles.categoryDot} style={{ background: CATEGORY_COLORS[i] }} />
            <span className={styles.categoryName}>{item.name}</span>
            <span className={styles.categoryCount}>{item.users.toLocaleString()}</span>
          </div>
          <div className={styles.categoryBarTrack}>
            <div
              className={styles.categoryBarFill}
              style={{
                width: `${(item.value / max) * 100}%`,
                background: CATEGORY_COLORS[i],
              }}
            />
          </div>
          <span className={styles.categoryPct}>{item.value}%</span>
        </div>
      ))}
    </div>
  );
};

export const Dashboard = () => {
  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Dashboard Overview</h1>
        <p className={styles.pageSubtitle}>Welcome back, here's what's happening today.</p>
      </div>

      <div className={styles.kpiGrid}>
        <Card>
          <div className={styles.kpiLabel}>
            Total Users
            <span className={styles.kpiTrend}>+12%</span>
          </div>
          <div className={styles.kpiValue}>{kpiData.totalUsers.toLocaleString()}</div>
        </Card>
        <Card>
          <div className={styles.kpiLabel}>
            Active Users
            <span className={styles.kpiTrend}>+5%</span>
          </div>
          <div className={styles.kpiValue}>{kpiData.activeUsers.toLocaleString()}</div>
        </Card>
        <Card>
          <div className={styles.kpiLabel}>
            WhatsApp Clicks
            <span className={styles.kpiTrend}>+18%</span>
          </div>
          <div className={styles.kpiValue}>{kpiData.whatsappClicks.toLocaleString()}</div>
        </Card>
        <Card>
          <div className={styles.kpiLabel}>
            MRR
            <span className={styles.kpiTrend}>+8%</span>
          </div>
          <div className={styles.kpiValue}>{kpiData.mrr}</div>
        </Card>
      </div>

      <div className={styles.chartGrid}>
        <Card>
          <CardHeader title="User Growth & Revenue" />
          <CardContent className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} />
                <RechartsTooltip />
                <Line yAxisId="left" type="monotone" dataKey="users" stroke="var(--accent-blue)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="var(--accent-green)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Category Distribution" />
          <CardContent>
            <CategoryDistribution data={categoriesData} />
          </CardContent>
        </Card>
      </div>

      <div className={styles.chartGrid}>
        <Card>
          <CardHeader title="Conversion Funnel" />
          <CardContent className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="funnelGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%"   stopColor="#55DDE0" />
                    <stop offset="100%" stopColor="#7B6FF0" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border-color)" />
                <XAxis type="number" hide />
                <YAxis dataKey="stage" type="category" axisLine={false} tickLine={false} width={120} />
                <RechartsTooltip />
                <Bar dataKey="count" fill="var(--color-surface-strong)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Recent Activity" />
          <CardContent>
            <div className={styles.recentActivity}>
              {recentActivity.map((activity) => (
                <div key={activity.id} className={styles.activityItem}>
                  <div className={styles.activityLeft}>
                    <div className={styles.activityIcon} style={{
                      backgroundColor: activity.type === 'success' ? 'var(--accent-green-light)' : 
                                       activity.type === 'warning' ? 'var(--warning-light)' : 
                                       activity.type === 'danger' ? 'var(--danger-light)' : '#E0E7FF',
                      color: activity.type === 'success' ? 'var(--accent-green)' : 
                             activity.type === 'warning' ? 'var(--warning)' : 
                             activity.type === 'danger' ? 'var(--danger)' : '#4338CA'
                    }}>
                      {activity.type === 'success' && <CheckCircle2 size={16} />}
                      {activity.type === 'warning' && <AlertTriangle size={16} />}
                      {activity.type === 'danger' && <ShieldX size={16} />}
                      {activity.type === 'info' && <Users size={16} />}
                    </div>
                    <div className={styles.activityInfo}>
                      <span className={styles.activityAction}>{activity.action}</span>
                      <span className={styles.activityUser}>{activity.user}</span>
                    </div>
                  </div>
                  <span className={styles.activityTime}>{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
