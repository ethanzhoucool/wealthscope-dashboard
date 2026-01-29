import React, { useEffect, useState } from 'react';
import WealthScopeSurvey from './components/WealthScopeSurvey';
import WealthScopeDashboard from './components/WealthScopeDashboard';

const VISITED_KEY = 'ws_hasSeenSurvey';
const LEVEL_KEY = 'ws_userLevel';

function App() {
  const [hasSeenSurvey, setHasSeenSurvey] = useState(false);
  const [userLevel, setUserLevel] = useState('beginner');

  useEffect(() => {
    const seen = localStorage.getItem(VISITED_KEY) === 'true';
    const storedLevel = localStorage.getItem(LEVEL_KEY);
    if (seen) {
      setHasSeenSurvey(true);
      if (storedLevel) setUserLevel(storedLevel);
    }
  }, []);

  const handleSurveyComplete = (level) => {
    const nextLevel = level || 'beginner';
    setUserLevel(nextLevel);
    setHasSeenSurvey(true);
    localStorage.setItem(VISITED_KEY, 'true');
    localStorage.setItem(LEVEL_KEY, nextLevel);
  };

  const handleResetSurvey = () => {
    localStorage.removeItem(VISITED_KEY);
    localStorage.removeItem(LEVEL_KEY);
    setHasSeenSurvey(false);
    setUserLevel('beginner');
  };

  if (!hasSeenSurvey) {
    return (
      <WealthScopeSurvey onComplete={handleSurveyComplete} />
    );
  }

  return (
    <WealthScopeDashboard initialLevel={userLevel} onResetSurvey={handleResetSurvey} />
  );
}

export default App;