export type Priority = 'critical' | 'high' | 'medium' | 'low'
export type VaultStatus = 'on-track' | 'behind' | 'ahead' | 'complete'

export interface Vault {
  id: string
  name: string
  icon: string
  color: string
  gradientFrom: string
  gradientTo: string
  target: number
  saved: number
  targetDate: string
  priority: Priority
  monthlyDeposit: number
  requiredMonthly: number
  status: VaultStatus
  streak: number
  notes: string
  locked: boolean
  autoEnabled: boolean
}

export interface Transaction {
  id: string
  vaultId: string
  vaultName: string
  vaultIcon: string
  vaultColor: string
  type: 'deposit' | 'withdrawal'
  amount: number
  date: string
  source: 'manual' | 'recurring' | 'paycheck'
}

export interface Badge {
  id: string
  name: string
  icon: string
  description: string
  earned: boolean
  earnedDate?: string
  xp: number
  category: 'milestone' | 'streak' | 'goal' | 'special'
}

export const VAULTS: Vault[] = [
  {
    id: '1',
    name: 'College Tuition Fund',
    icon: '🎓',
    color: '#3B82F6',
    gradientFrom: '#1d4ed8',
    gradientTo: '#3b82f6',
    target: 20000,
    saved: 4350,
    targetDate: 'Aug 2030',
    priority: 'critical',
    monthlyDeposit: 150,
    requiredMonthly: 235,
    status: 'behind',
    streak: 14,
    notes: 'Full tuition for state university. Need to increase contributions ASAP.',
    locked: true,
    autoEnabled: true,
  },
  {
    id: '2',
    name: 'Car Down Payment',
    icon: '🚗',
    color: '#8B5CF6',
    gradientFrom: '#6d28d9',
    gradientTo: '#8b5cf6',
    target: 8000,
    saved: 5360,
    targetDate: 'Mar 2026',
    priority: 'high',
    monthlyDeposit: 320,
    requiredMonthly: 300,
    status: 'ahead',
    streak: 31,
    notes: 'Reliable used vehicle, aiming for something under $25k total.',
    locked: false,
    autoEnabled: true,
  },
  {
    id: '3',
    name: 'Emergency Fund',
    icon: '🛡️',
    color: '#10B981',
    gradientFrom: '#047857',
    gradientTo: '#10b981',
    target: 6000,
    saved: 6000,
    targetDate: 'Completed',
    priority: 'critical',
    monthlyDeposit: 0,
    requiredMonthly: 0,
    status: 'complete',
    streak: 0,
    notes: '6 months of expenses. Fully funded — do not touch.',
    locked: true,
    autoEnabled: false,
  },
  {
    id: '4',
    name: 'Bali Vacation',
    icon: '🏝️',
    color: '#F59E0B',
    gradientFrom: '#b45309',
    gradientTo: '#f59e0b',
    target: 3500,
    saved: 1890,
    targetDate: 'Dec 2025',
    priority: 'medium',
    monthlyDeposit: 175,
    requiredMonthly: 160,
    status: 'ahead',
    streak: 8,
    notes: '2 weeks in Bali + Lombok. Flights + accommodation + spending money.',
    locked: false,
    autoEnabled: true,
  },
  {
    id: '5',
    name: 'New MacBook Pro',
    icon: '💻',
    color: '#EC4899',
    gradientFrom: '#be185d',
    gradientTo: '#ec4899',
    target: 2500,
    saved: 800,
    targetDate: 'Mar 2026',
    priority: 'low',
    monthlyDeposit: 125,
    requiredMonthly: 130,
    status: 'on-track',
    streak: 5,
    notes: 'M3 MacBook Pro 14" for dev work.',
    locked: false,
    autoEnabled: true,
  },
  {
    id: '6',
    name: 'House Down Payment',
    icon: '🏠',
    color: '#14B8A6',
    gradientFrom: '#0f766e',
    gradientTo: '#14b8a6',
    target: 60000,
    saved: 7200,
    targetDate: 'Dec 2028',
    priority: 'high',
    monthlyDeposit: 850,
    requiredMonthly: 820,
    status: 'on-track',
    streak: 22,
    notes: '20% down on a $300k home. Long-term — stay consistent every month.',
    locked: false,
    autoEnabled: true,
  },
  {
    id: '7',
    name: 'Wedding Fund',
    icon: '💍',
    color: '#F472B6',
    gradientFrom: '#db2777',
    gradientTo: '#f472b6',
    target: 15000,
    saved: 3200,
    targetDate: 'Jun 2027',
    priority: 'medium',
    monthlyDeposit: 400,
    requiredMonthly: 380,
    status: 'on-track',
    streak: 11,
    notes: 'Dream wedding for ~80 guests. Venue + catering + everything.',
    locked: false,
    autoEnabled: true,
  },
  {
    id: '8',
    name: 'Business Startup',
    icon: '🚀',
    color: '#6366F1',
    gradientFrom: '#4338ca',
    gradientTo: '#6366f1',
    target: 25000,
    saved: 1500,
    targetDate: 'Jan 2028',
    priority: 'medium',
    monthlyDeposit: 200,
    requiredMonthly: 220,
    status: 'behind',
    streak: 3,
    notes: 'SaaS product launch capital — dev costs, marketing, runway.',
    locked: false,
    autoEnabled: false,
  },
]

export const TRANSACTIONS: Transaction[] = [
  { id: 't1', vaultId: '2', vaultName: 'Car Down Payment',    vaultIcon: '🚗', vaultColor: '#8B5CF6', type: 'deposit',    amount: 320,  date: 'Jun 28, 2025', source: 'recurring' },
  { id: 't2', vaultId: '4', vaultName: 'Bali Vacation',        vaultIcon: '🏝️', vaultColor: '#F59E0B', type: 'deposit',    amount: 175,  date: 'Jun 28, 2025', source: 'paycheck'  },
  { id: 't3', vaultId: '6', vaultName: 'House Down Payment',   vaultIcon: '🏠', vaultColor: '#14B8A6', type: 'deposit',    amount: 850,  date: 'Jun 25, 2025', source: 'recurring' },
  { id: 't4', vaultId: '7', vaultName: 'Wedding Fund',         vaultIcon: '💍', vaultColor: '#F472B6', type: 'deposit',    amount: 400,  date: 'Jun 25, 2025', source: 'recurring' },
  { id: 't5', vaultId: '1', vaultName: 'College Tuition Fund', vaultIcon: '🎓', vaultColor: '#3B82F6', type: 'deposit',    amount: 150,  date: 'Jun 20, 2025', source: 'manual'    },
  { id: 't6', vaultId: '5', vaultName: 'New MacBook Pro',      vaultIcon: '💻', vaultColor: '#EC4899', type: 'deposit',    amount: 125,  date: 'Jun 20, 2025', source: 'recurring' },
  { id: 't7', vaultId: '4', vaultName: 'Bali Vacation',        vaultIcon: '🏝️', vaultColor: '#F59E0B', type: 'withdrawal', amount: 50,   date: 'Jun 15, 2025', source: 'manual'    },
  { id: 't8', vaultId: '8', vaultName: 'Business Startup',     vaultIcon: '🚀', vaultColor: '#6366F1', type: 'deposit',    amount: 200,  date: 'Jun 10, 2025', source: 'manual'    },
  { id: 't9', vaultId: '3', vaultName: 'Emergency Fund',       vaultIcon: '🛡️', vaultColor: '#10B981', type: 'deposit',    amount: 500,  date: 'Jun 1, 2025',  source: 'recurring' },
  { id: 't10',vaultId: '2', vaultName: 'Car Down Payment',     vaultIcon: '🚗', vaultColor: '#8B5CF6', type: 'deposit',    amount: 320,  date: 'May 28, 2025', source: 'recurring' },
]

export const BADGES: Badge[] = [
  { id: 'b1',  name: 'First Deposit',    icon: '🌱', description: 'Made your very first deposit',               earned: true,  earnedDate: 'Jan 15, 2025', xp: 50,   category: 'milestone' },
  { id: 'b2',  name: 'First $100',       icon: '💯', description: 'Saved $100 in a single vault',               earned: true,  earnedDate: 'Jan 22, 2025', xp: 100,  category: 'milestone' },
  { id: 'b3',  name: 'First $1,000',     icon: '🏆', description: 'Reached $1,000 in total savings',            earned: true,  earnedDate: 'Mar 5, 2025',  xp: 250,  category: 'milestone' },
  { id: 'b4',  name: '7-Day Streak',     icon: '🔥', description: 'Deposited 7 days in a row',                  earned: true,  earnedDate: 'Feb 8, 2025',  xp: 75,   category: 'streak'    },
  { id: 'b5',  name: '30-Day Streak',    icon: '⚡', description: 'Deposited 30 days in a row',                 earned: true,  earnedDate: 'Apr 2, 2025',  xp: 200,  category: 'streak'    },
  { id: 'b6',  name: 'Goal Achieved',    icon: '🎯', description: 'Fully funded a savings goal',                earned: true,  earnedDate: 'May 18, 2025', xp: 500,  category: 'goal'      },
  { id: 'b7',  name: 'Emergency Ready',  icon: '🛡️', description: 'Fully funded your Emergency Fund',           earned: true,  earnedDate: 'May 18, 2025', xp: 300,  category: 'goal'      },
  { id: 'b8',  name: 'Multi-Vaulter',    icon: '🚀', description: 'Created 5+ active vaults',                   earned: true,  earnedDate: 'Jun 1, 2025',  xp: 150,  category: 'special'   },
  { id: 'b9',  name: 'First $5,000',     icon: '💎', description: 'Accumulated $5,000 in total savings',        earned: true,  earnedDate: 'Jun 10, 2025', xp: 350,  category: 'milestone' },
  { id: 'b10', name: 'Automation Hero',  icon: '🤖', description: 'Set up 3+ recurring automations',            earned: true,  earnedDate: 'Jun 15, 2025', xp: 125,  category: 'special'   },
  { id: 'b11', name: '90-Day Streak',    icon: '🌟', description: 'Deposited 90 days in a row',                 earned: false, xp: 500,  category: 'streak'    },
  { id: 'b12', name: 'First $10,000',    icon: '💰', description: 'Hit $10,000 in total savings',               earned: false, xp: 500,  category: 'milestone' },
  { id: 'b13', name: '1-Year Saver',     icon: '📅', description: 'Saved consistently for a full year',         earned: false, xp: 750,  category: 'special'   },
  { id: 'b14', name: 'Vault Master',     icon: '👑', description: 'Completed 3+ savings goals',                 earned: false, xp: 1000, category: 'goal'      },
  { id: 'b15', name: 'First $25,000',    icon: '🏦', description: 'Accumulated $25,000 in total savings',       earned: false, xp: 1000, category: 'milestone' },
  { id: 'b16', name: 'Speed Saver',      icon: '💨', description: 'Hit a goal 30+ days ahead of schedule',      earned: false, xp: 400,  category: 'special'   },
]

export const MONTHLY_DATA = [
  { month: 'Jan', saved: 520,  goal: 1200 },
  { month: 'Feb', saved: 780,  goal: 1200 },
  { month: 'Mar', saved: 650,  goal: 1200 },
  { month: 'Apr', saved: 1100, goal: 1300 },
  { month: 'May', saved: 1420, goal: 1300 },
  { month: 'Jun', saved: 1655, goal: 1400 },
]

export const PROJECTION_DATA = [
  { month: 'Jul 25', balance: 27140 },
  { month: 'Aug 25', balance: 28795 },
  { month: 'Sep 25', balance: 30450 },
  { month: 'Oct 25', balance: 32105 },
  { month: 'Nov 25', balance: 33760 },
  { month: 'Dec 25', balance: 35415 },
  { month: 'Jan 26', balance: 37070 },
  { month: 'Feb 26', balance: 38725 },
]

export const totalSaved   = VAULTS.reduce((s, v) => s + v.saved, 0)
export const totalTarget  = VAULTS.reduce((s, v) => s + v.target, 0)
export const activeVaults = VAULTS.filter(v => v.status !== 'complete').length
export const monthlyRate  = VAULTS.reduce((s, v) => s + v.monthlyDeposit, 0)
export const totalXP      = BADGES.filter(b => b.earned).reduce((s, b) => s + b.xp, 0)

export const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n)

export const pct = (saved: number, target: number) =>
  Math.min(100, Math.round((saved / target) * 100))

export const statusMeta: Record<VaultStatus, { label: string; color: string; bg: string; dot: string }> = {
  'on-track': { label: 'On Track',  color: '#10B981', bg: 'rgba(16,185,129,0.12)', dot: '#10B981' },
  'behind':   { label: 'Behind',    color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', dot: '#F59E0B' },
  'ahead':    { label: 'Ahead',     color: '#60A5FA', bg: 'rgba(96,165,250,0.12)', dot: '#60A5FA' },
  'complete': { label: 'Complete',  color: '#10B981', bg: 'rgba(16,185,129,0.12)', dot: '#10B981' },
}

export const priorityMeta: Record<Priority, { label: string; color: string; bg: string }> = {
  'critical': { label: 'Critical', color: '#F87171', bg: 'rgba(248,113,113,0.12)' },
  'high':     { label: 'High',     color: '#FB923C', bg: 'rgba(251,146,60,0.12)'  },
  'medium':   { label: 'Medium',   color: '#60A5FA', bg: 'rgba(96,165,250,0.12)'  },
  'low':      { label: 'Low',      color: '#9CA3AF', bg: 'rgba(156,163,175,0.10)' },
}
