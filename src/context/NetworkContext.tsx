'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

type NetworkMode = 'internal' | 'external';

interface NetworkContextType {
  networkMode: NetworkMode;
  toggleNetworkMode: () => void;
  setNetworkMode: (mode: NetworkMode) => void;
  isAutoDetected: boolean;
}

const NetworkContext = createContext<NetworkContextType>({
  networkMode: 'external',
  toggleNetworkMode: () => {},
  setNetworkMode: () => {},
  isAutoDetected: false,
});

export const useNetworkMode = () => useContext(NetworkContext);

export function NetworkProvider({ children }: { children: React.ReactNode }) {
  const [networkMode, setNetworkMode] = useState<NetworkMode>('external');
  const [isAutoDetected, setIsAutoDetected] = useState(false);

  useEffect(() => {
    const hostname = window.location.hostname;
        const isInternal = 
      hostname === 'localhost' ||
      hostname.endsWith('.local') ||
      hostname.endsWith('.lan') ||
      /^127\./.test(hostname) ||
      /^192\.168\./.test(hostname) ||
      /^10\./.test(hostname) ||
      /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(hostname);

    if (isInternal) {
      setNetworkMode('internal');
      setIsAutoDetected(true);
    } else {
      setNetworkMode('external');
      setIsAutoDetected(true);
    }
  }, []);

  const value = useMemo(() => ({
    networkMode,
    toggleNetworkMode: () => setNetworkMode(prev => prev === 'internal' ? 'external' : 'internal'),
    setNetworkMode,
    isAutoDetected
  }), [networkMode, isAutoDetected]);

  return (
    <NetworkContext.Provider value={value}>
      {children}
    </NetworkContext.Provider>
  );
}
