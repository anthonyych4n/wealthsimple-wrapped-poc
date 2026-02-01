export interface TopStock {
  ticker: string;
  name: string;
  gainPercent: number;
  gainAmount: number;
}

export interface BiggestPurchase {
  ticker: string;
  name: string;
  amount: number;
  date: string;
  currentValue: number;
  gainPercent: number;
}

export interface TradingActivity {
  totalTrades: number;
  busiestMonth: string;
  tradesInBusiestMonth: number;
  favoriteDay: string;
  portfolioChecks: number;
}

export interface Diversification {
  score: number;
  totalStocks: number;
  totalSectors: number;
  usPercent: number;
  canadianPercent: number;
}

export interface Personality {
  type: string;
  description: string;
}

export interface UserData {
  name: string;
  year: number;
  totalInvested: number;
  totalTrades: number;
  portfolioValue: number;
  portfolioGain: number;
  portfolioGainPercent: number;
  marketBeat: number;
  sp500Return: number;
  topStock: TopStock;
  biggestPurchase: BiggestPurchase;
  tradingActivity: TradingActivity;
  diversification: Diversification;
  personality: Personality;
  milestones: string[];
  tfsaTaxSavings: number;
}

export type ScreenName =
  | 'welcome'
  | 'yearOverview'
  | 'portfolioValue'
  | 'marketComparison'
  | 'topStock'
  | 'biggestPurchase'
  | 'tradingActivity'
  | 'diversification'
  | 'personality'
  | 'milestones'
  | 'taxSavings'
  | 'lookingAhead'
  | 'shareableCard';

export interface ScreenProps {
  userData: UserData;
  onNext: () => void;
  onPrevious: () => void;
  onGoTo: (index: number) => void;
  isActive: boolean;
}

export interface NavigationState {
  currentIndex: number;
  totalScreens: number;
  isAutoAdvancing: boolean;
}
