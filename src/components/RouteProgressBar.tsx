import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/RouteProgressBar.css';

export const RouteProgressBar = () => {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setIsLoading(true);
    setProgress(0);

    // Simular progresso
    const timer1 = setTimeout(() => setProgress(30), 50);
    const timer2 = setTimeout(() => setProgress(60), 150);
    const timer3 = setTimeout(() => setProgress(90), 300);
    const timer4 = setTimeout(() => {
      setProgress(100);
      setTimeout(() => setIsLoading(false), 200);
    }, 400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [location]);

  if (!isLoading) return null;

  return (
    <div className="route-progress-container">
      <div
        className="route-progress-bar"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
