# Wealthsimple Wrapped - Technical Specification Document

## Project Overview
Build a proof-of-concept web application that showcases a "Wealthsimple Wrapped" year-in-review experience, similar to Spotify Wrapped. The app should demonstrate what an engaging, shareable annual investing summary could look like for Wealthsimple users.

## Tech Stack
- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React or React Icons
- **Deployment Ready**: Vercel-compatible

## Design System - Wealthsimple Brand

### Colors (Wealthsimple Brand Palette)
```
Primary Yellow: #FFD500
Black: #000000
White: #FFFFFF
Dark Gray: #1A1A1A
Medium Gray: #737373
Light Gray: #F5F5F5
Success Green: #00D68F
Error Red: #FF3B30
Purple Accent: #7B61FF
```

### Typography
- **Primary Font**: "Grilli Type" (fallback to "Inter" or system fonts for this POC)
- **Headings**: Bold, large, impactful
- **Body**: Clean, readable, medium weight
- **Numbers**: Tabular figures, bold for emphasis

### UI/UX Principles
- **Minimalist**: Clean, lots of white space, focused content
- **Bold Typography**: Large headlines, clear hierarchy
- **Smooth Animations**: Subtle, professional transitions
- **Story-like Flow**: Vertical progression like Instagram stories
- **Mobile-First**: Designed for mobile, scales to desktop

## Application Structure

### Layout Options (Choose One or Implement Both)

#### Option 1: Phone Mockup in Desktop View
- Desktop view shows an iPhone frame in the center
- The Wrapped experience runs inside the phone mockup
- Demonstrates mobile-first design
- More visually striking for a demo/pitch

#### Option 2: Responsive Full-Screen
- Mobile: Full-screen vertical experience
- Desktop: Centered card with max-width, vertical scrolling
- More traditional responsive design

**RECOMMENDED**: Option 1 for this POC (more impressive for pitch)

## Screen Flow (Story Progression)

### Screen 1: Opening / Welcome
```
Visual: Fade in with Wealthsimple logo
Text: "Your 2025 in Investing"
Subtext: "Anthony's Wealthsimple Wrapped"
Action: Tap/click to continue or auto-advance after 2s
```

### Screen 2: Year Overview
```
Headline: "This year, you invested"
Big Number: "$12,450"
Subtext: "Across 47 trades"
Visual: Simple upward trending line graph or bars
Animation: Numbers count up on entry
```

### Screen 3: Portfolio Value
```
Headline: "Your portfolio grew to"
Big Number: "$28,340"
Subtext: "That's a gain of $4,220 (17.5%)"
Visual: Circular progress indicator or growth visualization
Color: Green for positive
```

### Screen 4: Market Comparison
```
Headline: "You beat the market"
Big Number: "+3.2%"
Subtext: "S&P 500 returned 14.3% this year"
Visual: Two bars comparing your return vs S&P 500
Animation: Bars grow from left to right
```

### Screen 5: Top Stock
```
Headline: "Your MVP stock"
Stock: "NVIDIA (NVDA)"
Performance: "+127.8%"
Subtext: "Your best performer made you $1,830"
Visual: Stock ticker symbol large, maybe a sparkle effect
Color: Purple accent
```

### Screen 6: Biggest Purchase
```
Headline: "Your biggest bet"
Stock: "Apple Inc. (AAPL)"
Amount: "$2,100"
Date: "March 15, 2025"
Subtext: "Currently worth $2,380 (+13.3%)"
Visual: Calendar icon or date marker
```

### Screen 7: Trading Activity
```
Headline: "You made 47 trades"
Breakdown:
- Busiest month: "March (12 trades)"
- Favorite day: "Tuesdays"
- Portfolio checks: "847 times"
Visual: Small calendar heatmap or bar chart by month
Fun Fact: "That's checking every 10.3 hours"
```

### Screen 8: Diversification
```
Headline: "Your portfolio diversity"
Score: "7.5/10"
Breakdown:
- 15 different stocks
- 6 sectors
- 82% US, 18% Canadian
Visual: Pie chart or segment visualization
Color: Use brand colors for segments
```

### Screen 9: Investing Personality
```
Headline: "Your investing archetype"
Type: "The Steady Accumulator"
Description: "You invest consistently, favor tech stocks, and rarely panic sell. You're in it for the long haul."
Visual: Badge or icon representing the personality type
Color: Purple/Yellow accent
```

### Screen 10: Milestones
```
Headline: "2025 Milestones"
List:
✓ First $10K invested
✓ Reached $25K portfolio value
✓ Added 8 new positions
✓ Never missed a month investing
Visual: Checkmarks with icons
Animation: Check items appear one by one
```

### Screen 11: Tax Optimization (TFSA)
```
Headline: "Tax savings with TFSA"
Amount: "$847"
Subtext: "Tax you didn't pay on your gains this year"
Visual: Piggy bank or tax document icon
Color: Success green
```

### Screen 12: Looking Ahead
```
Headline: "Ready for 2026?"
Subtext: "Keep building your wealth"
Visual: Upward arrow or rocket
CTA Button: "Share My Wrapped" (generates shareable card)
Secondary CTA: "Start Over" or "View Again"
```

### Screen 13: Shareable Card
```
Visual: Condensed summary card with:
- Year (2025)
- Total invested
- Portfolio value
- Best stock
- Return %
- Wealthsimple branding
Size: Instagram story dimensions (1080x1920)
Action: Download or copy link
```

## Technical Implementation Details

### File Structure
```
wealthsimple-wrapped/
├── src/
│   ├── components/
│   │   ├── PhoneMockup.tsx       # iPhone frame wrapper
│   │   ├── Screen.tsx            # Base screen component
│   │   ├── ProgressDots.tsx      # Story progress indicators
│   │   ├── screens/
│   │   │   ├── WelcomeScreen.tsx
│   │   │   ├── YearOverviewScreen.tsx
│   │   │   ├── PortfolioValueScreen.tsx
│   │   │   ├── MarketComparisonScreen.tsx
│   │   │   ├── TopStockScreen.tsx
│   │   │   ├── BiggestPurchaseScreen.tsx
│   │   │   ├── TradingActivityScreen.tsx
│   │   │   ├── DiversificationScreen.tsx
│   │   │   ├── PersonalityScreen.tsx
│   │   │   ├── MilestonesScreen.tsx
│   │   │   ├── TaxSavingsScreen.tsx
│   │   │   ├── LookingAheadScreen.tsx
│   │   │   └── ShareableCardScreen.tsx
│   ├── data/
│   │   └── mockData.ts           # Fake user data
│   ├── hooks/
│   │   └── useScreenTransition.ts
│   ├── types/
│   │   └── index.ts              # TypeScript types
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── wealthsimple-logo.svg
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

### Mock Data Structure
```typescript
interface UserData {
  name: string;
  year: number;
  totalInvested: number;
  totalTrades: number;
  portfolioValue: number;
  portfolioGain: number;
  portfolioGainPercent: number;
  marketBeat: number; // percentage points above/below S&P 500
  topStock: {
    ticker: string;
    name: string;
    gainPercent: number;
    gainAmount: number;
  };
  biggestPurchase: {
    ticker: string;
    name: string;
    amount: number;
    date: string;
    currentValue: number;
    gainPercent: number;
  };
  tradingActivity: {
    totalTrades: number;
    busiestMonth: string;
    tradesInBusiestMonth: number;
    favoriteDay: string;
    portfolioChecks: number;
  };
  diversification: {
    score: number;
    totalStocks: number;
    totalSectors: number;
    usPercent: number;
    canadianPercent: number;
  };
  personality: {
    type: string;
    description: string;
  };
  milestones: string[];
  tfsaTaxSavings: number;
}
```

### Key Features

#### Navigation
- **Tap/Click to Advance**: Click anywhere on screen to go to next screen
- **Keyboard Navigation**: Arrow keys or Space to advance
- **Progress Dots**: Show current screen position (top of phone)
- **Auto-advance Option**: Optional 3-second auto-advance per screen
- **Swipe Support**: On mobile, swipe left/right to navigate

#### Animations (Framer Motion)
- **Screen Transitions**: Smooth slide or fade between screens
- **Number Animations**: Count-up effect for large numbers
- **Element Entrance**: Stagger children, fade-in effects
- **Chart Animations**: Animate bars/lines drawing in
- **Smooth**: 60fps, use transform properties (translateY, scale, opacity)

#### Responsive Behavior
- **Mobile (< 768px)**: Full-screen experience
- **Desktop**: iPhone mockup centered with gradient background
- **Phone Mockup**: 
  - iPhone 15 Pro dimensions (393 x 852)
  - Rounded corners, subtle shadow
  - Home indicator at bottom
  - Status bar at top (time, battery, signal)

### Styling Guidelines

#### Screen Layout Pattern
```
- Full-height screen (100vh or fill phone)
- Content centered vertically and horizontally
- Generous padding (48px top/bottom, 32px sides)
- Black or dark gradient background for most screens
- White text as default
- Yellow (#FFD500) for highlights and CTAs
```

#### Typography Scale
```
- Eyebrow/Label: 12-14px, uppercase, tracking-wide, gray
- Headline: 36-48px, bold, tight line-height
- Big Number: 56-72px, extra bold, tabular figures
- Subtext: 16-18px, medium weight, gray
- Body: 14-16px, regular weight
```

#### Button Styles
```
Primary CTA:
- Background: #FFD500 (yellow)
- Text: #000000 (black)
- Padding: 16px 32px
- Border-radius: 100px (pill shape)
- Font: 16px, bold
- Hover: Slight scale (1.02)

Secondary CTA:
- Background: transparent
- Border: 1px solid white
- Text: white
- Same dimensions as primary
```

### Animation Timing
```
- Screen transition: 400ms ease-out
- Number count-up: 1000ms ease-out
- Stagger delay: 100ms between children
- Button hover: 200ms ease
- Chart animations: 800ms ease-out
```

### Chart/Visualization Libraries
- **Recharts**: For bar charts, line charts (market comparison, trading activity)
- **CSS Only**: For progress bars, simple bars (lighter weight)
- **Framer Motion**: For animated numbers and custom visualizations

## ShareableCard Feature

### Requirements
- Generate a static image or HTML canvas
- Instagram story dimensions: 1080x1920px
- Contains:
  - Wealthsimple logo
  - Year (2025)
  - User's key stats (4-5 metrics)
  - Clean, branded design
  - "Made with Wealthsimple" footer
- Download as PNG or copy shareable link
- Use html2canvas or similar library

## Development Priorities

### Phase 1: Core Structure
1. Set up Vite + React + TypeScript project
2. Install dependencies (Tailwind, Framer Motion, Recharts)
3. Create phone mockup component
4. Create base Screen component with transitions
5. Implement navigation system

### Phase 2: Screens
6. Build all 13 screens with mock data
7. Implement animations for each screen
8. Add progress indicators

### Phase 3: Polish
9. Fine-tune animations and transitions
10. Responsive behavior (mobile + desktop)
11. Add keyboard/swipe navigation
12. Build shareable card generator

### Phase 4: Deploy
13. Test on multiple devices
14. Deploy to Vercel
15. Create README with demo link

## Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^10.16.0",
    "recharts": "^2.10.0",
    "lucide-react": "^0.300.0",
    "html2canvas": "^1.4.1"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "typescript": "^5.3.0",
    "vite": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

## Success Criteria

✅ Looks and feels like a real Wealthsimple product
✅ Smooth, professional animations (no jank)
✅ Mobile-first design that works on desktop
✅ All 13 screens implemented with mock data
✅ Can be navigated via tap/click/keyboard
✅ Shareable card can be downloaded
✅ Deployed and accessible via URL
✅ Code is clean, typed, and well-organized

## Demo Script (For Pitch)

When presenting to Wealthsimple:
1. Start on desktop showing phone mockup
2. Click through the experience smoothly
3. Highlight key features:
   - "Shareable moments drive organic growth"
   - "Gamification increases engagement"
   - "Educational insights build trust"
4. Show shareable card generation
5. Discuss technical implementation (API integration path)
6. Present engagement metrics from similar features

## Future Enhancements (Post-POC)

If this gets traction:
- Real API integration with Wealthsimple Trade API
- Personalized insights using ML
- Comparison with friends (opt-in)
- Historical data (multi-year wrapped)
- Animated videos instead of static cards
- Email/push notification when Wrapped is ready
- A/B testing framework for engagement optimization

## Notes for Claude Code

- Prioritize clean, readable code over clever optimizations
- Use TypeScript strictly (no `any` types)
- Component composition over large monolithic components
- Accessibility: Semantic HTML, ARIA labels where needed
- Performance: Lazy load screens, optimize animations
- Comments: Explain complex animation logic
- Mobile testing: Test on actual device if possible

## Brand Guidelines Compliance

This is a proof-of-concept that uses Wealthsimple's brand aesthetic for demonstration purposes only. The actual brand assets (fonts, exact colors, logos) should be confirmed with Wealthsimple's brand team before any production use.

---

**Target Completion**: 1-2 days of focused development
**Deployment**: Vercel (vercel.com)
**Demo URL Format**: wealthsimple-wrapped.vercel.app

Good luck! This could be a game-changing feature. 🚀