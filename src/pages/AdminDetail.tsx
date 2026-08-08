import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/types';
import { GetAdminDetails, GetIndividualLogs } from '@/lib/ActualQueryProvider';

import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
    ArrowLeft,
    Edit,
    User,
    Mail,
    Building2,
    Shield,
    Clock,
    Activity,
    Settings,
    Eye,
    Filter,
    Search,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    ChevronUp,
    ChevronsUpDown
} from 'lucide-react';
import { createColumnHelper, flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, type SortingState } from "@tanstack/react-table";
import { useQuery } from '@tanstack/react-query';
import { formatLastLogin } from '@/lib/utils';

interface UserData {
    id: string;
    name: string;
    email: string;
    role: 'superadmin' | 'ah_admin' | 'ah_associate';
    organization: string;
    organizations?: string[];
    status: 'active' | 'inactive' | 'pending';
    lastLogin: string;
    permissions: string[];
    createdAt?: string;
    updatedAt?: string;
}

type AuditLogData = {
    id: string;
    timestamp: string;
    user: {
        name: string;
        email: string;
    };
    practice: string;
    action: string;
    details: string;
};


const AdminDetail = () => {
    const { userId } = useParams();
    const navigate = useNavigate();
    const { token } = useSelector((state: RootState) => ({ token: state.token }));
    const [user, setUser] = useState<UserData | null>(null);

    // Table states for activity logs
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState("");

    const columnHelper = createColumnHelper<AuditLogData>();

    const { data: userData, isLoading: userLoading, isError: userError } = useQuery({
        queryKey: ['Admin-Detail', userId],
        queryFn: () => GetAdminDetails(userId as string, token),
        enabled: !!userId && token !== "",
        refetchOnWindowFocus: true
    });

    useEffect(() => {
        if (userData) {
            const mappedUser = {
                id: userData._id,
                name: userData.name,
                email: userData.email,
                mobile: userData.mobile,
                location: userData.location,
                role: userData.role.toLowerCase().replace(' ', '_') as 'superadmin' | 'ah_admin' | 'ah_associate',
                organization: userData.organisations?.[0]?.name || 'System Administration',
                organizations: userData.organisations?.map((org: any) => org.name) || [],
                status: (userData.status ? 'active' : 'inactive') as 'active' | 'inactive' | 'pending',
                lastLogin: formatLastLogin(userData.lastLogin),
                permissions: []
            };
            
            setUser(mappedUser);
        }
    }, [userData, userId]);

    // Table columns definition for activity logs
    const columns = [
        columnHelper.accessor('timestamp', {
            header: ({ column }) => (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="h-auto p-0 font-semibold hover:bg-transparent">
                    Timestamp
                    {column.getIsSorted() === 'asc' ? (
                        <ChevronUp className="ml-2 h-4 w-4" />
                    ) : column.getIsSorted() === 'desc' ? (
                        <ChevronDown className="ml-2 h-4 w-4" />
                    ) : (
                        <ChevronsUpDown className="ml-2 h-4 w-4" />
                    )}
                </Button>
            ),
            cell: ({ getValue }) => (
                <span className="font-mono text-sm">
                    {new Date(getValue()).toLocaleString()}
                </span>
            )
        }),
        columnHelper.accessor('action', {
            header: ({ column }) => (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="h-auto p-0 font-semibold hover:bg-transparent">
                    Action
                    {column.getIsSorted() === 'asc' ? (
                        <ChevronUp className="ml-2 h-4 w-4" />
                    ) : column.getIsSorted() === 'desc' ? (
                        <ChevronDown className="ml-2 h-4 w-4" />
                    ) : (
                        <ChevronsUpDown className="ml-2 h-4 w-4" />
                    )}
                </Button>
            ),
            cell: ({ getValue }) => (
                <span className="text-sm font-medium">{getValue()}</span>
            )
        }),
        columnHelper.accessor((row) => user?.organization || 'N/A', {
            id: 'practice',
            header: ({ column }) => (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="h-auto p-0 font-semibold hover:bg-transparent">
                    Practice
                    {column.getIsSorted() === 'asc' ? (
                        <ChevronUp className="ml-2 h-4 w-4" />
                    ) : column.getIsSorted() === 'desc' ? (
                        <ChevronDown className="ml-2 h-4 w-4" />
                    ) : (
                        <ChevronsUpDown className="ml-2 h-4 w-4" />
                    )}
                </Button>
            ),
            cell: ({ getValue }) => (
                <span className="text-sm">{getValue()}</span>
            )
        }),
        columnHelper.accessor('details', {
            header: ({ column }) => (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="h-auto p-0 font-semibold hover:bg-transparent">
                    Details
                    {column.getIsSorted() === 'asc' ? (
                        <ChevronUp className="ml-2 h-4 w-4" />
                    ) : column.getIsSorted() === 'desc' ? (
                        <ChevronDown className="ml-2 h-4 w-4" />
                    ) : (
                        <ChevronsUpDown className="ml-2 h-4 w-4" />
                    )}
                </Button>
            ),
            cell: ({ getValue }) => (
                <span className="text-sm text-muted-foreground">{getValue()}</span>
            )
        })
    ];

    // Table configuration
    const table = useReactTable({
        data: [],
        columns,
        state: {
            sorting,
            globalFilter,
        },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: {
            pagination: { pageSize: 10 },
            sorting: [{ id: "timestamp", desc: true }]
        }
    });


    const getInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-success-muted text-success-muted-foreground';
            case 'inactive': return 'bg-error-muted text-error-muted-foreground';
            case 'pending': return 'bg-warning-muted text-warning-muted-foreground';
            default: return 'bg-muted text-muted-foreground';
        }
    };

    const getRoleName = (role: string) => {
        switch (role) {
            case 'superadmin': return 'Super Admin';
            case 'ah_admin': return 'AH Admin';
            case 'ah_associate': return 'AH Associate';
            default: return role;
        }
    };

    const getRoleColor = (role: string) => {
        switch (role) {
            case 'superadmin': return 'bg-primary text-primary-foreground';
            case 'ah_admin': return 'bg-secondary text-secondary-foreground';
            case 'ah_associate': return 'bg-info-muted text-info-muted-foreground';
            default: return 'bg-muted text-muted-foreground';
        }
    };

    const getRoleDescription = (role: string) => {
        switch (role) {
            case 'superadmin': return 'Full system access and control';
            case 'ah_admin': return 'Can manage multiple practices';
            case 'ah_associate': return 'Can perform eligibility checks across multiple practices';
            default: return 'Standard user access';
        }
    };

    const breadcrumbs = [
        { label: 'Home', path: '/' },
        { label: 'Admin Management', path: '/admins' },
        { label: user ? user.name : 'User Details' }
    ];


    if (!user) {
        return (
            <PageContainer title="User Not Found" breadcrumbs={breadcrumbs}>
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <User className="w-12 h-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-semibold mb-2">User Not Found</h3>
                        <p className="text-muted-foreground mb-6">The requested user could not be found.</p>
                        <Button variant="outline" onClick={() => navigate('/admins')}>
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Admins
                        </Button>
                    </CardContent>
                </Card>
            </PageContainer>
        );
    }

    return (
        <PageContainer
            title="User Details"
            description="View user information and access details"
            breadcrumbs={breadcrumbs}
        >
            <div className="space-y-6">
                {/* Header with actions */}
                <div className="flex items-center justify-between">
                    <Button variant="outline" onClick={() => navigate('/admins')}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Admins
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* User Profile Card */}
                    <div className="lg:col-span-1">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <User className="w-5 h-5" />
                                    Admin Profile
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex flex-col items-center text-center">
                                    <Avatar className="w-20 h-20 mb-4">
                                        <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
                                            {getInitials(user.name)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <h2 className="text-xl font-semibold">{user.name}</h2>
                                    <p className="text-muted-foreground flex items-center gap-1 mt-1">
                                        <Mail className="w-3 h-3" />
                                        {user.email}
                                    </p>
                                    <Badge className={`${getStatusColor(user.status)} mt-3`} variant="secondary">
                                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                                    </Badge>
                                </div>

                                <Separator />

                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-sm">
                                        <Clock className="w-4 h-4 text-muted-foreground" />
                                        <span className="text-muted-foreground">Last login:</span>
                                        <span className="font-medium">{user.lastLogin}</span>
                                    </div>

                                    {user.createdAt && (
                                        <div className="flex items-center gap-2 text-sm">
                                            <Activity className="w-4 h-4 text-muted-foreground" />
                                            <span className="text-muted-foreground">Created:</span>
                                            <span className="font-medium">{new Date(user.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Details and Permissions */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Role Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Shield className="w-5 h-5" />
                                    Role & Access
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-3">
                                            <Badge className={getRoleColor(user.role)} variant="secondary">
                                                {getRoleName(user.role)}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            {getRoleDescription(user.role)}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Practice Access */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Building2 className="w-5 h-5" />
                                    Practice Access
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {(user.role === 'ah_admin' || user.role === 'ah_associate') && user.organizations && user.organizations.length > 1 ? (
                                    <div className="space-y-3">
                                        <p className="text-sm text-muted-foreground mb-3">
                                            This {user.role === 'ah_admin' ? 'admin can manage' : 'associate can perform eligibility checks across'} multiple practices:
                                        </p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            {user.organizations.map((organization, index) => (
                                                <div key={index} className="flex items-center gap-2 p-3 border rounded-lg">
                                                    <Building2 className="w-4 h-4 text-muted-foreground" />
                                                    <span className="font-medium">{organization}</span>
                                                    {organization === user.organization && (
                                                        <Badge variant="outline" className="text-xs">Primary</Badge>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 p-4 border rounded-lg">
                                        <Building2 className="w-5 h-5 text-muted-foreground" />
                                        <div>
                                            <span className="font-medium">{user.organization}</span>
                                            <p className="text-sm text-muted-foreground">
                                                {user.role === 'superadmin' ? 'System administration' : 'Primary practice'}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* User Activity Logs */}
                        <Card className="border-0">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Activity className="w-5 h-5" />
                                    Activity Logs
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {/* Search */}
                                <div className="mb-6">
                                    <div className="relative max-w-sm">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                                        <Input
                                            placeholder="Search activity logs..."
                                            value={globalFilter}
                                            onChange={(e) => setGlobalFilter(e.target.value)}
                                            className="pl-10"
                                        />
                                    </div>
                                </div>

                                {/* Activity Logs Table */}
                                {false ? (
                                    <div className="text-center py-8">
                                        <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4 animate-pulse" />
                                        <h3 className="text-lg font-semibold mb-2">Loading Activity Logs...</h3>
                                        <p className="text-muted-foreground">Please wait while we fetch the activity data.</p>
                                    </div>
                                ) : false ? (
                                    <div className="text-center py-8">
                                        <Activity className="w-12 h-12 text-destructive mx-auto mb-4" />
                                        <h3 className="text-lg font-semibold mb-2">Failed to Load Logs</h3>
                                        <p className="text-muted-foreground">There was an error loading the activity logs.</p>
                                    </div>
                                ) : !false|| [].length === 0 ? (
                                    <div className="text-center py-8">
                                        <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                                        <h3 className="text-lg font-semibold mb-2">No Activity Logs</h3>
                                        <p className="text-muted-foreground">This user hasn't performed any actions yet.</p>
                                    </div>
                                ) : (
                                    <>
                                        <div className="rounded-md border bg-card">
                                            <Table>
                                                <TableHeader>
                                                    {table.getHeaderGroups().map((headerGroup) => (
                                                        <TableRow key={headerGroup.id}>
                                                            {headerGroup.headers.map((header) => (
                                                                <TableHead key={header.id} className="font-semibold">
                                                                    {header.isPlaceholder
                                                                        ? null
                                                                        : flexRender(
                                                                            header.column.columnDef.header,
                                                                            header.getContext()
                                                                        )}
                                                                </TableHead>
                                                            ))}
                                                        </TableRow>
                                                    ))}
                                                </TableHeader>
                                                <TableBody>
                                                    {table.getRowModel().rows?.length ? (
                                                        table.getRowModel().rows.map((row) => (
                                                            <TableRow key={row.id} className="cursor-pointer hover:bg-muted/50">
                                                                {row.getVisibleCells().map((cell) => (
                                                                    <TableCell key={cell.id}>
                                                                        {flexRender(
                                                                            cell.column.columnDef.cell,
                                                                            cell.getContext()
                                                                        )}
                                                                    </TableCell>
                                                                ))}
                                                            </TableRow>
                                                        ))
                                                    ) : (
                                                        <TableRow>
                                                            <TableCell colSpan={columns.length} className="h-24 text-center">
                                                                No results.
                                                            </TableCell>
                                                        </TableRow>
                                                    )}
                                                </TableBody>
                                            </Table>
                                        </div>

                                        {/* Pagination */}
                                        <div className="flex items-center justify-between space-x-2 py-4 px-6">
                                            <div className="flex-1 text-sm text-muted-foreground">
                                                Page {table.getState().pagination.pageIndex + 1} of{" "}
                                                {table.getPageCount()}
                                            </div>
                                            <div className="flex items-center space-x-6 lg:space-x-8">
                                                <div className="flex items-center space-x-2">
                                                    <p className="text-sm font-medium">Rows per page</p>
                                                    <Select
                                                        value={`${table.getState().pagination.pageSize}`}
                                                        onValueChange={(value) => {
                                                            table.setPageSize(Number(value))
                                                        }}
                                                    >
                                                        <SelectTrigger className="h-8 w-[70px]">
                                                            <SelectValue placeholder={table.getState().pagination.pageSize} />
                                                        </SelectTrigger>
                                                        <SelectContent side="top">
                                                            {[10, 20, 30, 40, 50].map((pageSize) => (
                                                                <SelectItem key={pageSize} value={`${pageSize}`}>
                                                                    {pageSize}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                <div className="flex w-[100px] items-center justify-center text-sm font-medium">
                                                    Page {table.getState().pagination.pageIndex + 1} of{" "}
                                                    {table.getPageCount()}
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <Button
                                                        variant="outline"
                                                        className="hidden h-8 w-8 p-0 lg:flex"
                                                        onClick={() => table.setPageIndex(0)}
                                                        disabled={!table.getCanPreviousPage()}
                                                    >
                                                        <span className="sr-only">Go to first page</span>
                                                        <ChevronsLeft className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        className="h-8 w-8 p-0"
                                                        onClick={() => table.previousPage()}
                                                        disabled={!table.getCanPreviousPage()}
                                                    >
                                                        <span className="sr-only">Go to previous page</span>
                                                        <ChevronLeft className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        className="h-8 w-8 p-0"
                                                        onClick={() => table.nextPage()}
                                                        disabled={!table.getCanNextPage()}
                                                    >
                                                        <span className="sr-only">Go to next page</span>
                                                        <ChevronRight className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        className="hidden h-8 w-8 p-0 lg:flex"
                                                        onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                                                        disabled={!table.getCanNextPage()}
                                                    >
                                                        <span className="sr-only">Go to last page</span>
                                                        <ChevronsRight className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </PageContainer>
    );
};

export default AdminDetail;