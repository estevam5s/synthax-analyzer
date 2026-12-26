import React, { createContext, useContext, useState, useEffect } from 'react';

interface CookiePreferences {
  necessary: boolean;
  functional: boolean;
  analytics: boolean;
}

interface CookieConsentContextType {
  showBanner: boolean;
  preferences: CookiePreferences;
  acceptAll: () => void;
  acceptNecessary: () => void;
  setCustomPreferences: (prefs: CookiePreferences) => void;
  closeBanner: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined);

const STORAGE_KEY = 'algomaster_cookie_consent';

export const CookieConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showBanner, setShowBanner] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true, // Sempre true, não pode ser desativado
    functional: false,
    analytics: false,
  });

  useEffect(() => {
    const savedConsent = localStorage.getItem(STORAGE_KEY);

    if (!savedConsent) {
      // Primeira visita - mostrar banner após um pequeno delay
      setTimeout(() => {
        setShowBanner(true);
      }, 1500);
    } else {
      // Já tem consentimento salvo
      const saved = JSON.parse(savedConsent);
      setPreferences(saved.preferences);
      setShowBanner(false);

      // Aplicar preferências (inicializar analytics se aceito, etc.)
      applyPreferences(saved.preferences);
    }
  }, []);

  const applyPreferences = (prefs: CookiePreferences) => {
    // Aqui você pode inicializar serviços baseado nas preferências
    if (prefs.analytics) {
      // Inicializar Google Analytics, etc.
      console.log('Analytics enabled');
    }

    if (prefs.functional) {
      // Habilitar cookies funcionais
      console.log('Functional cookies enabled');
    }
  };

  const saveConsent = (prefs: CookiePreferences) => {
    const consent = {
      preferences: prefs,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    setPreferences(prefs);
    applyPreferences(prefs);
    setShowBanner(false);
  };

  const acceptAll = () => {
    saveConsent({
      necessary: true,
      functional: true,
      analytics: true,
    });
  };

  const acceptNecessary = () => {
    saveConsent({
      necessary: true,
      functional: false,
      analytics: false,
    });
  };

  const setCustomPreferences = (prefs: CookiePreferences) => {
    saveConsent({ ...prefs, necessary: true }); // Necessary sempre true
  };

  const closeBanner = () => {
    setShowBanner(false);
  };

  return (
    <CookieConsentContext.Provider
      value={{
        showBanner,
        preferences,
        acceptAll,
        acceptNecessary,
        setCustomPreferences,
        closeBanner,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
};

export const useCookieConsent = () => {
  const context = useContext(CookieConsentContext);
  if (context === undefined) {
    throw new Error('useCookieConsent must be used within a CookieConsentProvider');
  }
  return context;
};
