import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './contexts/ThemeContext';
import { TradingProvider } from './contexts/TradingContext';
import { TutorialProvider } from './contexts/TutorialContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TradingInterface from './components/TradingInterface';
import Portfolio from './components/Portfolio';
import Leaderboard from './components/Leaderboard';
import Tutorial from './components/Tutorial';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 10, // 10 minutes
    },
  },
});

type Page = 'dashboard' | 'trading' | 'portfolio' | 'leaderboard';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'trading':
        return <TradingInterface />;
      case 'portfolio':
        return <Portfolio />;
      case 'leaderboard':
        return <Leaderboard />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TradingProvider>
          <TutorialProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
              <Header />
              <div className="flex">
                <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
                <main className="flex-1 p-6 ml-16 lg:ml-64">
                  {renderCurrentPage()}
                </main>
              </div>
              <Tutorial />
              <Toaster 
                position="bottom-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: 'var(--toast-bg)',
                    color: 'var(--toast-color)',
                  },
                }}
              />
            </div>
          </TutorialProvider>
        </TradingProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;