import { ReactNode } from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
interface BreadcrumbItem {
  label: string;
  path?: string;
}
interface PageContainerProps {
  title: string;
  description?: string;
  children: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
}
const routeLabels: Record<string, string> = {
  '/': 'Dashboard',
  '/practices': 'Practices',
  '/admins': 'Admin Management',
  '/users': 'User Management',
  '/batch-processing': 'Batch Processing',
  '/audit-logs': 'Audit Logs',
  '/api-management': 'API Management',
  '/system-health': 'System Health',
  '/security': 'Security',
  '/settings': 'Settings'
};
export const PageContainer = ({
  title,
  description,
  children,
  breadcrumbs,
  actions
}: PageContainerProps) => {
  const location = useLocation();

  // Auto-generate breadcrumbs if not provided
  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    if (breadcrumbs) return breadcrumbs;
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const items: BreadcrumbItem[] = [{
      label: 'Dashboard',
      path: '/'
    }];
    let currentPath = '';
    pathSegments.forEach(segment => {
      currentPath += `/${segment}`;
      const label = routeLabels[currentPath] || segment.charAt(0).toUpperCase() + segment.slice(1);
      items.push({
        label,
        path: currentPath
      });
    });
    return items;
  };
  const breadcrumbItems = generateBreadcrumbs();
  return <div className="flex-1">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-5 md:px-6 py-3 xs:py-4 sm:py-5 md:py-6 space-y-3 xs:space-y-4 sm:space-y-5 md:space-y-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-1.5 xs:space-x-2 text-xs xs:text-sm text-muted-foreground">
          {location.pathname !== '/' && <Link to="/" className="flex items-center hover:text-foreground transition-colors">
              <Home className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4" />
            </Link>}
          
          {breadcrumbItems.slice(1).map((item, index) => <div key={index} className="flex items-center space-x-1.5 xs:space-x-2">
              <ChevronRight className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4" />
              {item.path && index < breadcrumbItems.length - 2 ? <Link to={item.path} className="hover:text-foreground transition-colors truncate max-w-[120px] xs:max-w-[150px] sm:max-w-none">
                  {item.label}
                </Link> : <span className="text-foreground font-medium truncate max-w-[120px] xs:max-w-[150px] sm:max-w-none">{item.label}</span>}
            </div>)}
        </nav>

        {/* Page Header */}
        <div className="space-y-3 md:space-y-0">
          {/* Mobile Layout: Title → Description → Buttons */}
          <div className="flex flex-col md:hidden space-y-3">
            <h1 className="text-xl font-heading font-bold whitespace-nowrap" style={{
            color: 'hsl(var(--heading))'
          }}>{title}</h1>
            {description && <p className="text-xs text-muted-foreground break-words my-[4px]">{description}</p>}
            {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
          </div>
          
          {/* Desktop Layout: (Title + Description) on left, Buttons on right */}
          <div className="hidden md:flex items-start justify-between gap-3 md:gap-4">
            <div className="flex-1">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-heading font-bold whitespace-nowrap" style={{
              color: 'hsl(var(--heading))'
            }}>{title}</h1>
              {description && <p className="text-sm md:text-base text-muted-foreground mt-1 break-words">{description}</p>}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
        </div>

        {/* Page Content */}
        <div className="animate-fade-in">
          {children}
        </div>
      </div>
    </div>;
};