import React, { createContext, useContext, useState } from 'react';

export interface TutorialStep {
  id: string;
  title: string;
  content: string;
  target: string;
  position: 'top' | 'bottom' | 'left' | 'right';
}

const tutorialSteps: TutorialStep[] = [
  {
    id: '1',
    title: 'Welcome to TradeSim Pro!',
    content: 'This is your trading simulation platform. You start with $10,000 in virtual money to practice trading.',
    target: '[data-tutorial="welcome"]',
    position: 'bottom',
  },
  {
    id: '2',
    title: 'Market Overview',
    content: 'Here you can see all available markets: stocks, forex, crypto, and commodities. Each shows real-time prices.',
    target: '[data-tutorial="markets"]',
    position: 'right',
  },
  {
    id: '3',
    title: 'Trading Interface',
    content: 'Click on any asset to open the trading interface where you can buy or sell positions.',
    target: '[data-tutorial="trading"]',
    position: 'left',
  },
  {
    id: '4',
    title: 'Portfolio Tracking',
    content: 'Monitor your positions, profit/loss, and trading history in the portfolio section.',
    target: '[data-tutorial="portfolio"]',
    position: 'top',
  },
  {
    id: '5',
    title: 'Risk Management',
    content: 'Always use stop-loss orders and never risk more than you can afford to lose. This is practice, but good habits start here!',
    target: '[data-tutorial="risk"]',
    position: 'top',
  },
];

interface TutorialContextType {
  isActive: boolean;
  currentStep: number;
  steps: TutorialStep[];
  startTutorial: () => void;
  nextStep: () => void;
  prevStep: () => void;
  endTutorial: () => void;
  skipTutorial: () => void;
}

const TutorialContext = createContext<TutorialContextType | undefined>(undefined);

export function TutorialProvider({ children }: { children: React.ReactNode }) {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const startTutorial = () => {
    setIsActive(true);
    setCurrentStep(0);
  };

  const nextStep = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      endTutorial();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const endTutorial = () => {
    setIsActive(false);
    setCurrentStep(0);
    localStorage.setItem('tutorial-completed', 'true');
  };

  const skipTutorial = () => {
    setIsActive(false);
    setCurrentStep(0);
  };

  // Auto-start tutorial for first-time users
  React.useEffect(() => {
    const completed = localStorage.getItem('tutorial-completed');
    if (!completed) {
      setTimeout(() => startTutorial(), 1000);
    }
  }, []);

  return (
    <TutorialContext.Provider value={{
      isActive,
      currentStep,
      steps: tutorialSteps,
      startTutorial,
      nextStep,
      prevStep,
      endTutorial,
      skipTutorial,
    }}>
      {children}
    </TutorialContext.Provider>
  );
}

export function useTutorial() {
  const context = useContext(TutorialContext);
  if (!context) {
    throw new Error('useTutorial must be used within TutorialProvider');
  }
  return context;
}