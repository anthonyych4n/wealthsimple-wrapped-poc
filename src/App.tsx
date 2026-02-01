import { PhoneMockup, MobileWrapper } from './components/PhoneMockup';
import { ProgressDots } from './components/ProgressDots';
import { useScreenTransition } from './hooks/useScreenTransition';
import { mockUserData } from './data/mockData';
import {
  WelcomeScreen,
  YearOverviewScreen,
  PortfolioValueScreen,
  MarketComparisonScreen,
  TopStockScreen,
  BiggestPurchaseScreen,
  TradingActivityScreen,
  DiversificationScreen,
  PersonalityScreen,
  MilestonesScreen,
  TaxSavingsScreen,
  LookingAheadScreen,
  ShareableCardScreen,
} from './components/screens';

function WrappedExperience() {
  const {
    currentIndex,
    totalScreens,
    goToNext,
    goToPrevious,
    goTo,
    restart,
    handleTouchStart,
    handleTouchEnd,
  } = useScreenTransition();

  return (
    <div 
      className="relative h-full w-full overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <ProgressDots
        total={totalScreens}
        current={currentIndex}
        onDotClick={goTo}
      />

      <WelcomeScreen
        userData={mockUserData}
        isActive={currentIndex === 0}
        onNext={goToNext}
      />
      <YearOverviewScreen
        userData={mockUserData}
        isActive={currentIndex === 1}
        onNext={goToNext}
      />
      <PortfolioValueScreen
        userData={mockUserData}
        isActive={currentIndex === 2}
        onNext={goToNext}
      />
      <MarketComparisonScreen
        userData={mockUserData}
        isActive={currentIndex === 3}
        onNext={goToNext}
      />
      <TopStockScreen
        userData={mockUserData}
        isActive={currentIndex === 4}
        onNext={goToNext}
      />
      <BiggestPurchaseScreen
        userData={mockUserData}
        isActive={currentIndex === 5}
        onNext={goToNext}
      />
      <TradingActivityScreen
        userData={mockUserData}
        isActive={currentIndex === 6}
        onNext={goToNext}
      />
      <DiversificationScreen
        userData={mockUserData}
        isActive={currentIndex === 7}
        onNext={goToNext}
      />
      <PersonalityScreen
        userData={mockUserData}
        isActive={currentIndex === 8}
        onNext={goToNext}
      />
      <MilestonesScreen
        userData={mockUserData}
        isActive={currentIndex === 9}
        onNext={goToNext}
      />
      <TaxSavingsScreen
        userData={mockUserData}
        isActive={currentIndex === 10}
        onNext={goToNext}
      />
      <LookingAheadScreen
        userData={mockUserData}
        isActive={currentIndex === 11}
        onNext={goToNext}
        onRestart={restart}
      />
      <ShareableCardScreen
        userData={mockUserData}
        isActive={currentIndex === 12}
        onPrevious={goToPrevious}
      />
    </div>
  );
}

function App() {
  return (
    <>
      <PhoneMockup>
        <WrappedExperience />
      </PhoneMockup>
      
      <MobileWrapper>
        <WrappedExperience />
      </MobileWrapper>
    </>
  );
}

export default App;
