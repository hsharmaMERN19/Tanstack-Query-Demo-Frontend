import { Header } from './Header';
import { ErrorBoundary } from '../ErrorBoundary';
import { Outlet, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/reducers';
import { useEffect } from 'react';

interface LayoutProps {
  children?: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const navigate = useNavigate();
  const { token } = useSelector((state: RootState) => state);

  useEffect(() => {
    if (token === '' || !token) {
      navigate('/');
    }
  }, [token, navigate]);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      
      <main className="flex-1 pb-4 sm:pb-6 lg:pb-8 w-full">
        <ErrorBoundary>
          {children || <Outlet />}
        </ErrorBoundary>
      </main>
    </div>
  );
};