import React from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import { kpiData, growthData, funnelData, categoriesData, recentActivity } from '../utils/mockData';
import { Users, TrendingUp, AlertTriangle, ShieldX, CheckCircle2 } from 'lucide-react';
import styles from './Dashboard.module.css';

const COLORS = ['#10B981', '#1E293B', '#F59E0B', '#EF4444', '#64748B'];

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
          <CardContent className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoriesData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoriesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className={styles.chartGrid}>
        <Card>
          <CardHeader title="Conversion Funnel" />
          <CardContent className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border-color)" />
                <XAxis type="number" hide />
                <YAxis dataKey="stage" type="category" axisLine={false} tickLine={false} width={120} />
                <RechartsTooltip />
                <Bar dataKey="count" fill="var(--accent-blue)" radius={[0, 4, 4, 0]} />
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
