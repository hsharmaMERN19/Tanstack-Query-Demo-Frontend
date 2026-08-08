import { useEffect } from 'react';
import { useLoader } from '@/contexts/LoaderContext';

export const useGlobalLoader = (isLoading: boolean) => {
  const { setLoading } = useLoader();

  useEffect(() => {
    setLoading(isLoading);
  }, [isLoading, setLoading]);
};
