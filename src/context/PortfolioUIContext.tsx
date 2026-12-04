import React, { createContext, useContext } from 'react';

export interface PortfolioUIContextValue {
  openAskAi: () => void;
  openSearch: () => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export const PortfolioUIContext = createContext<PortfolioUIContextValue>({
  openAskAi: () => {},
  openSearch: () => {},
  isDark: true,
  toggleTheme: () => {},
});

export function usePortfolioUI() {
  return useContext(PortfolioUIContext);
}
