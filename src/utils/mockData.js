export const kpiData = {
  totalUsers: 14205,
  activeUsers: 8432,
  newSignups: 423,
  whatsappClicks: 1250,
  telegramClicks: 890,
  conversionRate: '8.4%',
  mrr: '$42,500',
};

export const growthData = [
  { name: 'Jan', users: 8000, revenue: 24000 },
  { name: 'Feb', users: 9500, revenue: 28000 },
  { name: 'Mar', users: 11000, revenue: 32000 },
  { name: 'Apr', users: 12500, revenue: 38000 },
  { name: 'May', users: 14205, revenue: 42500 },
];

export const funnelData = [
  { stage: 'Visit', count: 50000 },
  { stage: 'Signup', count: 25000 },
  { stage: 'Profile Completion', count: 18000 },
  { stage: 'Contact Click', count: 12000 },
  { stage: 'Premium', count: 4200 },
];

export const categoriesData = [
  { name: 'Serious Relationship', value: 45, active: true, users: 6392, engagement: 'High' },
  { name: 'Casual Dating', value: 25, active: true, users: 3551, engagement: 'Medium' },
  { name: 'Friendship', value: 15, active: true, users: 2130, engagement: 'Low' },
  { name: 'Travel Partner', value: 10, active: true, users: 1420, engagement: 'Medium' },
  { name: 'Activity Partner', value: 5, active: false, users: 712, engagement: 'Low' },
];

export const usersData = [
  { id: 1, name: 'Alex Johnson', email: 'alex@example.com', age: 28, location: 'New York, NY', category: 'Serious Relationship', plan: 'Premium', status: 'Active', waClicks: 12, tgClicks: 4, joinDate: '2023-11-12', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 2, name: 'Sarah Miller', email: 'sarah@example.com', age: 32, location: 'Los Angeles, CA', category: 'Casual Dating', plan: 'Free', status: 'Active', waClicks: 5, tgClicks: 8, joinDate: '2024-01-05', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 3, name: 'Michael Chen', email: 'mike@example.com', age: 25, location: 'Chicago, IL', category: 'Friendship', plan: 'Free', status: 'Flagged', waClicks: 45, tgClicks: 32, joinDate: '2024-02-20', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: 4, name: 'Emily Davis', email: 'emily@example.com', age: 29, location: 'Austin, TX', category: 'Serious Relationship', plan: 'Premium', status: 'Active', waClicks: 2, tgClicks: 1, joinDate: '2023-08-14', avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: 5, name: 'James Wilson', email: 'james@example.com', age: 35, location: 'Miami, FL', category: 'Travel Partner', plan: 'Premium', status: 'Banned', waClicks: 105, tgClicks: 89, joinDate: '2023-10-30', avatar: 'https://i.pravatar.cc/150?u=5' },
  { id: 6, name: 'Jessica Taylor', email: 'jess@example.com', age: 27, location: 'Seattle, WA', category: 'Casual Dating', plan: 'Free', status: 'Active', waClicks: 8, tgClicks: 0, joinDate: '2024-03-15', avatar: 'https://i.pravatar.cc/150?u=6' },
  { id: 7, name: 'David Martinez', email: 'david@example.com', age: 31, location: 'Denver, CO', category: 'Serious Relationship', plan: 'Premium', status: 'Active', waClicks: 15, tgClicks: 5, joinDate: '2024-04-02', avatar: 'https://i.pravatar.cc/150?u=7' },
];

export const reportsData = [
  { id: 101, reportedUser: 'Michael Chen', reporter: 'Emily Davis', reason: 'Spam / High volume messages', severity: 'Medium', timestamp: '2024-05-04T10:23:00Z', status: 'Pending' },
  { id: 102, reportedUser: 'James Wilson', reporter: 'Sarah Miller', reason: 'Inappropriate behavior', severity: 'High', timestamp: '2024-05-03T14:45:00Z', status: 'Resolved' },
  { id: 103, reportedUser: 'Anonymous_92', reporter: 'Alex Johnson', reason: 'Fake profile / Scammer', severity: 'Critical', timestamp: '2024-05-04T08:12:00Z', status: 'Pending' },
];

export const clickTrendsData = [
  { name: 'Mon', whatsapp: 120, telegram: 80 },
  { name: 'Tue', whatsapp: 132, telegram: 95 },
  { name: 'Wed', whatsapp: 101, telegram: 70 },
  { name: 'Thu', whatsapp: 145, telegram: 110 },
  { name: 'Fri', whatsapp: 180, telegram: 140 },
  { name: 'Sat', whatsapp: 250, telegram: 190 },
  { name: 'Sun', whatsapp: 210, telegram: 160 },
];

export const ticketsData = [
  { id: 'T-1042', user: 'Sarah Miller', subject: 'Cannot upgrade to premium', status: 'Open', date: '2024-05-04' },
  { id: 'T-1041', user: 'Alex Johnson', subject: 'Bug in category selection', status: 'Pending', date: '2024-05-03' },
  { id: 'T-1040', user: 'David Martinez', subject: 'Refund request', status: 'Resolved', date: '2024-05-01' },
];

export const recentActivity = [
  { id: 1, action: 'New Premium Subscription', user: 'David Martinez', time: '10 mins ago', type: 'success' },
  { id: 2, action: 'User Reported', user: 'Michael Chen', time: '1 hour ago', type: 'warning' },
  { id: 3, action: 'User Banned', user: 'James Wilson', time: '3 hours ago', type: 'danger' },
  { id: 4, action: 'New Signup', user: 'Jessica Taylor', time: '5 hours ago', type: 'info' },
];
