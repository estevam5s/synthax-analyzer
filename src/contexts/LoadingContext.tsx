import React, { createContext, useContext, useState, useEffect } from 'react';

interface LoadingContextType {
  isInitialLoading: boolean;
  setInitialLoadingComplete: () => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export const LoadingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isInitialLoading, setIsInitialLoading] = useState(() => {
    // Verificar se já carregou anteriormente nesta sessão
    const hasLoaded = sessionStorage.getItem('hasInitiallyLoaded');
    return !hasLoaded;
  });

  const setInitialLoadingComplete = () => {
    sessionStorage.setItem('hasInitiallyLoaded', 'true');
    setIsInitialLoading(false);
  };

  return (
    <LoadingContext.Provider value={{ isInitialLoading, setInitialLoadingComplete }}>
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (context === undefined) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
};
