import { FC } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface NavigationProps {
  customBreadcrumbs?: BreadcrumbItem[];
}

export const Navigation: FC<NavigationProps> = ({ customBreadcrumbs }) => {
  const defaultBreadcrumbs = [
    { label: 'Dashboard', href: '/dashboard' }
  ];

  const breadcrumbs = customBreadcrumbs || defaultBreadcrumbs;

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
      {breadcrumbs.map((crumb, index) => (
        <div key={index} className="flex items-center">
          {index > 0 && <ChevronRight className="w-4 h-4 mx-2" />}
          {crumb.href ? (
            <Link 
              to={crumb.href}
              className="hover:text-foreground transition-colors"
            >
              {crumb.label}
            </Link>
          ) : (
            <span className="text-foreground font-medium">{crumb.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
};