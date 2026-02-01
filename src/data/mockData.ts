import type { UserData } from '../types';

export const mockUserData: UserData = {
  name: 'Anthony',
  year: 2025,
  totalInvested: 12450,
  totalTrades: 47,
  portfolioValue: 28340,
  portfolioGain: 4220,
  portfolioGainPercent: 17.5,
  marketBeat: 3.2,
  sp500Return: 14.3,
  topStock: {
    ticker: 'NVDA',
    name: 'NVIDIA',
    gainPercent: 127.8,
    gainAmount: 1830,
  },
  biggestPurchase: {
    ticker: 'AAPL',
    name: 'Apple Inc.',
    amount: 2100,
    date: 'March 15, 2025',
    currentValue: 2380,
    gainPercent: 13.3,
  },
  tradingActivity: {
    totalTrades: 47,
    busiestMonth: 'March',
    tradesInBusiestMonth: 12,
    favoriteDay: 'Tuesdays',
    portfolioChecks: 847,
  },
  diversification: {
    score: 7.5,
    totalStocks: 15,
    totalSectors: 6,
    usPercent: 82,
    canadianPercent: 18,
  },
  personality: {
    type: 'The Steady Accumulator',
    description: "You invest consistently, favor tech stocks, and rarely panic sell. You're in it for the long haul.",
  },
  milestones: [
    'First $10K invested',
    'Reached $25K portfolio value',
    'Added 8 new positions',
    'Never missed a month investing',
  ],
  tfsaTaxSavings: 847,
};

export const SCREEN_COUNT = 13;

export const SCREENS = [
  'welcome',
  'yearOverview',
  'portfolioValue',
  'marketComparison',
  'topStock',
  'biggestPurchase',
  'tradingActivity',
  'diversification',
  'personality',
  'milestones',
  'taxSavings',
  'lookingAhead',
  'shareableCard',
] as const;
