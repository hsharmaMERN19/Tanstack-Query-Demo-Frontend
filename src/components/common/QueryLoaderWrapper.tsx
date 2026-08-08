import React, { useEffect } from 'react';
import { useIsFetching, useIsMutating } from '@tanstack/react-query';
import { useLoader } from '@/contexts/LoaderContext';
import { GlobalLoader } from './GlobalLoader';

interface QueryLoaderWrapperProps {
  children: React.ReactNode;
}

export const QueryLoaderWrapper: React.FC<QueryLoaderWrapperProps> = ({ children }) => {
  const { setLoading } = useLoader();
  const isFetching = useIsFetching();
  const isMutating = useIsMutating();
  
  const isLoading = isFetching > 0 || isMutating > 0;

  useEffect(() => {
    setLoading(isLoading);
  }, [isLoading, setLoading]);

  return (
    <>
      {children}
      <GlobalLoader isLoading={isLoading} />
    </>
  );
};
