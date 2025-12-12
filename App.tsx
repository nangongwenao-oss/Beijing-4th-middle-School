import React, { useState } from 'react';
import { Screen } from './types';
import Layout from './components/Layout';
import Login from './components/Login';
import AIGuide from './components/AIGuide';
import HistoryTimeline from './components/HistoryTimeline';
import AlumniDirectory from './components/AlumniDirectory';
import SpiritHeritage from './components/SpiritHeritage';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.LOGIN);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentScreen(Screen.TIMELINE); // Redirect to timeline after login as per prototype 1 description
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.TIMELINE:
        return <HistoryTimeline />;
      case Screen.AI_GUIDE:
        return <AIGuide />;
      case Screen.ALUMNI:
        return <AlumniDirectory />;
      case Screen.SPIRIT:
        return <SpiritHeritage />;
      default:
        return <HistoryTimeline />;
    }
  };

  if (!isAuthenticated || currentScreen === Screen.LOGIN) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <Layout currentScreen={currentScreen} onNavigate={setCurrentScreen}>
      {renderScreen()}
    </Layout>
  );
};

export default App;
