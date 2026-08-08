import { useSelector } from 'react-redux';
import {
    Building2,
    Users,
    FileCheck,
    CheckCircle,
    Shield,
    BarChart3,
    Activity,
    Clock,
    TrendingUp,
    AlertTriangle
} from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { StatsCard } from '@/components/dashboard/StatsCard';
import RecentBatchProcessing from '@/components/dashboard/RecentBatchProcessing';
import { RootState } from '@/store/reducers';

export default function Dashboard() {
    const { user } = useSelector((state: RootState) => state);

    // Common top cards for all admin roles
    const topCards = [
        {
            title: 'Total Practices',
            value: '23',
            description: 'Registered healthcare practices',
            icon: Building2,
            trend: { value: 3, isPositive: true },
            status: 'info' as const
        },
        {
            title: 'Active Users',
            value: '147',
            description: 'Current active users',
            icon: Users,
            trend: { value: 8, isPositive: true },
            status: 'success' as const
        },
        {
            title: 'Eligibility Checks',
            value: '2,847',
            description: 'This month',
            icon: FileCheck,
            trend: { value: 15, isPositive: true },
            status: 'info' as const
        },
        {
            title: 'Batch Jobs Processed',
            value: '89',
            description: 'Completed this month',
            icon: BarChart3,
            trend: { value: 12, isPositive: true },
            status: 'success' as const
        }
    ];

    // Practice Admin specific cards
    const practiceAdminCards = [
        {
            title: 'Patients Verified',
            value: '247',
            icon: FileCheck,
            status: 'info' as const
        },
        {
            title: 'Active Staff',
            value: '8',
            icon: Users,
            status: 'success' as const
        },
        {
            title: 'Eligible Patients',
            value: '189',
            icon: CheckCircle,
            status: 'success' as const
        },
        {
            title: 'Insurance Payers',
            value: '12',
            icon: Building2,
            status: 'info' as const
        }
    ];

    // RCM User specific cards
    const rcmUserCards = [
        {
            title: 'Patients Processed',
            value: '156',
            icon: FileCheck,
            status: 'info' as const
        },
        {
            title: 'Batch Jobs',
            value: '23',
            icon: BarChart3,
            status: 'info' as const
        },
        {
            title: 'Eligible Claims',
            value: '134',
            icon: CheckCircle,
            status: 'success' as const
        },
        {
            title: 'Pending Review',
            value: '22',
            icon: AlertTriangle,
            status: 'warning' as const
        }
    ];

    return (
        <PageContainer
            title="Dashboard"
            description={
                ['SUPER ADMIN', 'AH ADMIN', 'AH ASSOCIATE'].includes(user?.role)
                    ? "System overview and key metrics"
                    : ['PRACTICE ADMIN', 'RCM USER'].includes(user?.role)
                        ? "Welcome to your dashboard"
                        : "Welcome to your dashboard"
            }
        >
            <div className="space-y-6">
                {/* Common Top Cards for All Admin Roles */}
                {['SUPER ADMIN', 'AH ADMIN', 'AH ASSOCIATE'].includes(user?.role) && (
                    <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
                        {topCards.map((stat, index) => (
                            <StatsCard
                                key={index}
                                title={stat.title}
                                value={stat.value}
                                description={stat.description}
                                icon={stat.icon}
                                trend={stat.trend}
                                status={stat.status}
                            />
                        ))}
                    </div>
                )}

                {/* Practice Admin Top Cards */}
                {user?.role === 'PRACTICE ADMIN' && (
                    <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
                        {practiceAdminCards.map((stat, index) => (
                            <StatsCard
                                key={index}
                                title={stat.title}
                                value={stat.value}
                                icon={stat.icon}
                                status={stat.status}
                            />
                        ))}
                    </div>
                )}

                {/* RCM User Top Cards */}
                {user?.role === 'RCM USER' && (
                    <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
                        {rcmUserCards.map((stat, index) => (
                            <StatsCard
                                key={index}
                                title={stat.title}
                                value={stat.value}
                                icon={stat.icon}
                                status={stat.status}
                            />
                        ))}
                    </div>
                )}

                {/* Recent Batch Processing - visible to all roles */}
                <RecentBatchProcessing />

                {/* Recent Activity - visible to specific roles */}
                {/* {['SUPER ADMIN', 'AH ADMIN', 'AH ASSOCIATE', 'PRACTICE ADMIN'].includes(user?.role) && (
                    <RecentActivity />
                )} */}
            </div>
        </PageContainer>
    );
}