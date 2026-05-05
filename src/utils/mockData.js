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
  {
    id: 1, name: 'Alex Johnson', email: 'alex@example.com', age: 28, location: 'New York, NY',
    category: 'Serious Relationship', plan: 'Premium', status: 'Active',
    waClicks: 12, tgClicks: 4, joinDate: '2023-11-12', avatar: 'https://i.pravatar.cc/150?u=1',
    bio: 'Software engineer who loves hiking, cooking, and live music. Looking for something real and long-term.',
    profileViews: 342, profileImages: ['https://i.pravatar.cc/300?u=1a', 'https://i.pravatar.cc/300?u=1b', 'https://i.pravatar.cc/300?u=1c'],
    lastActive: '2 hours ago', reportCount: 0,
  },
  {
    id: 2, name: 'Sarah Miller', email: 'sarah@example.com', age: 32, location: 'Los Angeles, CA',
    category: 'Casual Dating', plan: 'Free', status: 'Active',
    waClicks: 5, tgClicks: 8, joinDate: '2024-01-05', avatar: 'https://i.pravatar.cc/150?u=2',
    bio: 'Freelance photographer and coffee addict. Enjoy spontaneous road trips and rooftop sunsets.',
    profileViews: 218, profileImages: ['https://i.pravatar.cc/300?u=2a', 'https://i.pravatar.cc/300?u=2b'],
    lastActive: '1 day ago', reportCount: 0,
  },
  {
    id: 3, name: 'Michael Chen', email: 'mike@example.com', age: 25, location: 'Chicago, IL',
    category: 'Friendship', plan: 'Free', status: 'Flagged',
    waClicks: 45, tgClicks: 32, joinDate: '2024-02-20', avatar: 'https://i.pravatar.cc/150?u=3',
    bio: 'Into gaming, anime, and late-night ramen runs. Just here to meet cool people.',
    profileViews: 89, profileImages: ['https://i.pravatar.cc/300?u=3a'],
    lastActive: '30 minutes ago', reportCount: 3,
  },
  {
    id: 4, name: 'Emily Davis', email: 'emily@example.com', age: 29, location: 'Austin, TX',
    category: 'Serious Relationship', plan: 'Premium', status: 'Active',
    waClicks: 2, tgClicks: 1, joinDate: '2023-08-14', avatar: 'https://i.pravatar.cc/150?u=4',
    bio: 'Yoga instructor and plant mom. Passionate about sustainability and slow living.',
    profileViews: 504, profileImages: ['https://i.pravatar.cc/300?u=4a', 'https://i.pravatar.cc/300?u=4b', 'https://i.pravatar.cc/300?u=4c'],
    lastActive: '5 hours ago', reportCount: 0,
  },
  {
    id: 5, name: 'James Wilson', email: 'james@example.com', age: 35, location: 'Miami, FL',
    category: 'Travel Partner', plan: 'Premium', status: 'Banned',
    waClicks: 105, tgClicks: 89, joinDate: '2023-10-30', avatar: 'https://i.pravatar.cc/150?u=5',
    bio: 'Entrepreneur and world traveler. Have visited 40+ countries and counting.',
    profileViews: 671, profileImages: ['https://i.pravatar.cc/300?u=5a', 'https://i.pravatar.cc/300?u=5b'],
    lastActive: '3 days ago', reportCount: 7,
  },
  {
    id: 6, name: 'Jessica Taylor', email: 'jess@example.com', age: 27, location: 'Seattle, WA',
    category: 'Casual Dating', plan: 'Free', status: 'Active',
    waClicks: 8, tgClicks: 0, joinDate: '2024-03-15', avatar: 'https://i.pravatar.cc/150?u=6',
    bio: 'Barista by day, bookworm by night. Big fan of rainy days and indie films.',
    profileViews: 155, profileImages: ['https://i.pravatar.cc/300?u=6a', 'https://i.pravatar.cc/300?u=6b'],
    lastActive: '12 hours ago', reportCount: 0,
  },
  {
    id: 7, name: 'David Martinez', email: 'david@example.com', age: 31, location: 'Denver, CO',
    category: 'Serious Relationship', plan: 'Premium', status: 'Active',
    waClicks: 15, tgClicks: 5, joinDate: '2024-04-02', avatar: 'https://i.pravatar.cc/150?u=7',
    bio: 'Architect with a love for the outdoors. Weekends are for skiing and craft beer.',
    profileViews: 290, profileImages: ['https://i.pravatar.cc/300?u=7a', 'https://i.pravatar.cc/300?u=7b', 'https://i.pravatar.cc/300?u=7c'],
    lastActive: '4 hours ago', reportCount: 0,
  },
];

export const reportsData = [
  { id: 101, reportedUser: 'Michael Chen', reporter: 'Emily Davis', reason: 'Spam / High volume messages', severity: 'Medium', timestamp: '2024-05-04T10:23:00Z', status: 'Pending' },
  { id: 102, reportedUser: 'James Wilson', reporter: 'Sarah Miller', reason: 'Inappropriate behavior', severity: 'High', timestamp: '2024-05-03T14:45:00Z', status: 'Resolved' },
  { id: 103, reportedUser: 'Anonymous_92', reporter: 'Alex Johnson', reason: 'Fake profile / Scammer', severity: 'Critical', timestamp: '2024-05-04T08:12:00Z', status: 'Pending' },
];

export const clickTrendsData = {
  '7d': [
    { name: 'Mon', whatsapp: 120, telegram: 80 },
    { name: 'Tue', whatsapp: 132, telegram: 95 },
    { name: 'Wed', whatsapp: 101, telegram: 70 },
    { name: 'Thu', whatsapp: 145, telegram: 110 },
    { name: 'Fri', whatsapp: 180, telegram: 140 },
    { name: 'Sat', whatsapp: 250, telegram: 190 },
    { name: 'Sun', whatsapp: 210, telegram: 160 },
  ],
  '1m': [
    { name: 'Wk 1', whatsapp: 820, telegram: 540 },
    { name: 'Wk 2', whatsapp: 930, telegram: 610 },
    { name: 'Wk 3', whatsapp: 880, telegram: 590 },
    { name: 'Wk 4', whatsapp: 1050, telegram: 720 },
  ],
  '3m': [
    { name: 'Jan', whatsapp: 3200, telegram: 2100 },
    { name: 'Feb', whatsapp: 3800, telegram: 2500 },
    { name: 'Mar', whatsapp: 4200, telegram: 2900 },
  ],
  '12m': [
    { name: 'Jan', whatsapp: 3200, telegram: 2100 },
    { name: 'Feb', whatsapp: 3800, telegram: 2500 },
    { name: 'Mar', whatsapp: 4200, telegram: 2900 },
    { name: 'Apr', whatsapp: 3900, telegram: 2700 },
    { name: 'May', whatsapp: 4500, telegram: 3100 },
    { name: 'Jun', whatsapp: 5100, telegram: 3600 },
    { name: 'Jul', whatsapp: 4800, telegram: 3400 },
    { name: 'Aug', whatsapp: 5300, telegram: 3800 },
    { name: 'Sep', whatsapp: 4700, telegram: 3200 },
    { name: 'Oct', whatsapp: 5600, telegram: 4000 },
    { name: 'Nov', whatsapp: 6100, telegram: 4400 },
    { name: 'Dec', whatsapp: 6800, telegram: 4900 },
  ],
};

export const clickMetrics = {
  '7d':  { whatsapp: 1138,  telegram: 855,  ctr: '4.2%' },
  '1m':  { whatsapp: 4820,  telegram: 3190, ctr: '4.8%' },
  '3m':  { whatsapp: 13400, telegram: 9100, ctr: '5.1%' },
  '12m': { whatsapp: 57000, telegram: 39200, ctr: '5.4%' },
};

export const ticketsData = [
  { id: 'T-1042', user: 'Sarah Miller', subject: 'Cannot upgrade to premium', status: 'Open', date: '2024-05-04' },
  { id: 'T-1041', user: 'Alex Johnson', subject: 'Bug in category selection', status: 'Pending', date: '2024-05-03' },
  { id: 'T-1040', user: 'David Martinez', subject: 'Refund request', status: 'Resolved', date: '2024-05-01' },
];

export const broadcastsData = [
  { id: 1, title: 'Welcome to Pairmate!',           segment: 'All Users',      method: 'In-App',      sent: '2024-05-01', recipients: 14205, opens: 9840 },
  { id: 2, title: 'Upgrade to Premium — 20% off',   segment: 'Free Users',     method: 'In-App + Email', sent: '2024-04-22', recipients: 9983, opens: 4210 },
  { id: 3, title: 'New matches in your area',        segment: 'Premium Users',  method: 'In-App',      sent: '2024-04-15', recipients: 4222, opens: 3890 },
  { id: 4, title: 'Complete your profile',           segment: 'Free Users',     method: 'Email',       sent: '2024-04-08', recipients: 9983, opens: 2100 },
  { id: 5, title: 'We miss you — come back!',        segment: 'Active in last 7 days', method: 'In-App + Email', sent: '2024-03-30', recipients: 8432, opens: 5600 },
];

export const recentActivity = [
  { id: 1, action: 'New Premium Subscription', user: 'David Martinez', time: '10 mins ago', type: 'success' },
  { id: 2, action: 'User Reported', user: 'Michael Chen', time: '1 hour ago', type: 'warning' },
  { id: 3, action: 'User Banned', user: 'James Wilson', time: '3 hours ago', type: 'danger' },
  { id: 4, action: 'New Signup', user: 'Jessica Taylor', time: '5 hours ago', type: 'info' },
];
