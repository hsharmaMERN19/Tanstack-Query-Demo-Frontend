import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Search, Plus, MoreHorizontal, Users, Download, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronUp, ChevronDown, ChevronsUpDown, RefreshCw } from 'lucide-react';
import AddEditAdminDialog from '@/components/users/AddEditAdminDialog';
import { createColumnHelper, flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, type SortingState, type ColumnFiltersState } from '@tanstack/react-table';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/types';
import { AdminList, ToggleAdminStatus } from '@/lib/ActualQueryProvider';

interface UserData {
    _id: string;
    userId: string;
    name: string;
    email: string;
    mobile: string;
    location: string;
    role: 'SUPER ADMIN' | 'AH ADMIN' | 'AH ASSOCIATE';
    organisations: Array<{ _id: string; name: string }>;
    status: boolean;
    lastLogin: string;
    createdAt: string;
}

const AdminsPage = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const { token, user } = useSelector((e: RootState) => ({ token: e.token, user: e.user }));

    // Table states
    const columnHelper = createColumnHelper<UserData>();
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [globalFilter, setGlobalFilter] = useState("");
    const [roleFilter, setRoleFilter] = useState<string>("all");
    const [statusFilter, setStatusFilter] = useState<string>("all");
    const [data, setData] = useState<UserData[]>([]);

    const { data: admins, isSuccess, isError, error, isLoading, isRefetching, refetch } = useQuery({
        queryKey: ['Admins'],
        queryFn: () => AdminList(token),
        enabled: token !== ""
    })
    useEffect(() => { isError && console.log(error) }, [isError])
    useEffect(() => { isSuccess && !isRefetching && setData(admins) }, [isSuccess, isRefetching])

    const getStatusBadge = (status: boolean) => {
        return <Badge variant={status ? 'active' : 'inactive'}>{status ? 'Active' : 'Inactive'}</Badge>;
    };

    const getRoleName = (role: string) => {
        switch (role) {
            case 'SUPER ADMIN': return 'Super Admin';
            case 'AH ADMIN': return 'AH Admin';
            case 'AH ASSOCIATE': return 'AH Associate';
            default: return role;
        }
    };

    const getRoleBadgeVariant = (role: string): "error" | "info" | "warning" | "outline" => {
        switch (role) {
            case 'SUPER ADMIN': return 'error';
            case 'AH ADMIN': return 'info';
            case 'AH ASSOCIATE': return 'warning';
            default: return 'outline';
        }
    };

    const getInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    // Table columns definition
    const columns = useMemo(() => [
        columnHelper.accessor('name', {
            id: 'user',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="h-auto p-0 font-semibold hover:bg-transparent"
                >
                    User
                    {column.getIsSorted() === 'asc' ? (
                        <ChevronUp className="ml-2 h-4 w-4" />
                    ) : column.getIsSorted() === 'desc' ? (
                        <ChevronDown className="ml-2 h-4 w-4" />
                    ) : (
                        <ChevronsUpDown className="ml-2 h-4 w-4" />
                    )}
                </Button>
            ),
            cell: ({ row }) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-medium text-sm">
                        {getInitials(row.original.name)}
                    </div>
                    <div>
                        <p className="font-medium">{row.original.name}</p>
                        <p className="text-sm text-muted-foreground">{row.original.email}</p>
                    </div>
                </div>
            )
        }),
        columnHelper.accessor('role', {
            header: ({ column }) => (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="h-auto p-0 font-semibold hover:bg-transparent">
                    Role
                    {column.getIsSorted() === 'asc' ? (
                        <ChevronUp className="ml-2 h-4 w-4" />
                    ) : column.getIsSorted() === 'desc' ? (
                        <ChevronDown className="ml-2 h-4 w-4" />
                    ) : (
                        <ChevronsUpDown className="ml-2 h-4 w-4" />
                    )}
                </Button>
            ),
            cell: ({ getValue }) => {
                const role = getValue();
                return <Badge variant={getRoleBadgeVariant(role)}>{getRoleName(role)}</Badge>;
            }
        }),
        columnHelper.accessor('organisations', {
            header: ({ column }) => (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="h-auto p-0 font-semibold hover:bg-transparent">
                    Organizations
                    {column.getIsSorted() === 'asc' ? (
                        <ChevronUp className="ml-2 h-4 w-4" />
                    ) : column.getIsSorted() === 'desc' ? (
                        <ChevronDown className="ml-2 h-4 w-4" />
                    ) : (
                        <ChevronsUpDown className="ml-2 h-4 w-4" />
                    )}
                </Button>
            ),
            cell: ({ getValue }) => {
                const list = getValue()
                return (
                    <div>
                        {
                            list.length === 0
                                ?
                                <span className="text-muted-foreground">No organizations</span>
                                : list.length === 1
                                    ?
                                    <span className="truncate max-w-[200px]">{list[0].name}</span>
                                    :
                                    <>
                                        <span className="truncate max-w-[200px]">{list[0].name}</span>
                                        <p className="text-xs text-muted-foreground">
                                            +{list.length - 1} more
                                        </p>
                                    </>
                        }
                    </div>
                );
            }
        }),
        columnHelper.accessor('status', {
            header: ({ column }) => (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="h-auto p-0 font-semibold hover:bg-transparent">
                    Status
                    {column.getIsSorted() === 'asc' ? (
                        <ChevronUp className="ml-2 h-4 w-4" />
                    ) : column.getIsSorted() === 'desc' ? (
                        <ChevronDown className="ml-2 h-4 w-4" />
                    ) : (
                        <ChevronsUpDown className="ml-2 h-4 w-4" />
                    )}
                </Button>
            ),
            cell: ({ getValue }) => {
                const status = getValue();
                return getStatusBadge(status);
            }
        }),
        columnHelper.display({
            id: 'actions',
            header: '',
            cell: ({ row }) => {
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                                <MoreHorizontal className="w-4 h-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-background border z-50">
                            <DropdownMenuItem
                                onClick={(e) => {
                                    e.stopPropagation();
                                    navigate(`/admins/${row.original._id}`)
                                }}
                            >
                                View Details
                            </DropdownMenuItem>
                            {
                                (user?.role === 'SUPER ADMIN' || (user?.role === 'AH ADMIN' && row.original.role === 'AH ASSOCIATE')) &&
                                <DropdownMenuItem
                                    onClick={(e) => {
                                        e.stopPropagation();
                                    }}
                                >
                                    Edit
                                </DropdownMenuItem>
                            }
                            <DropdownMenuItem
                                onClick={(e) => {
                                    e.stopPropagation();
                                }}
                            >
                                {row.original.status ? 'Deactivate' : 'Activate'}
                            </DropdownMenuItem>
                            {
                                user?.role === 'SUPER ADMIN' &&
                                <DropdownMenuItem
                                    className="text-destructive"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    Delete
                                </DropdownMenuItem>
                            }
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            }
        })
    ], [navigate]);

    // Table configuration
    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            globalFilter,
            columnFilters
        },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: {
            pagination: { pageSize: 10 }
        },
        manualSorting: true, // Server-side sorting
        manualFiltering: false // Client-side filtering
    });

    return (
        <PageContainer
            title="Admin Management"
            description="Manage admin accounts, roles, and permissions"
            actions={
                <div className="flex gap-3">
                    <Button variant="outline">
                        <Download className="w-4 h-4" />
                        Export
                    </Button>
                    <Button variant="secondary">
                        <Plus className="w-4 h-4" />
                        Add Admin
                    </Button>
                </div>
            }
        >

            {/* Filters */}
            <Card className="mb-6">
                <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center flex-1">
                            <div className="relative flex-1 max-w-sm">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                                <Input
                                    placeholder="Search admins..."
                                    value={globalFilter}
                                    onChange={(e) => setGlobalFilter(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                            <Select value={roleFilter} onValueChange={setRoleFilter}>
                                <SelectTrigger className="w-full sm:w-[180px]">
                                    <SelectValue placeholder="Filter by role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Roles</SelectItem>
                                    <SelectItem value="superadmin">Super Admin</SelectItem>
                                    <SelectItem value="ah_admin">AH Admin</SelectItem>
                                    <SelectItem value="ah_associate">AH Associate</SelectItem>
                                </SelectContent>
                            </Select>
                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-full sm:w-[180px]">
                                    <SelectValue placeholder="Filter by status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Status</SelectItem>
                                    <SelectItem value="active">Active</SelectItem>
                                    <SelectItem value="inactive">Inactive</SelectItem>
                                </SelectContent>
                            </Select>
                            {(roleFilter !== 'all' || statusFilter !== 'all') && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        setRoleFilter('all');
                                        setStatusFilter('all');
                                    }}
                                >
                                    Clear Filters
                                </Button>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Admins Table */}
            <Card className="border-0">
                <CardContent className="p-0">
                    {isError ?
                        <div className="text-center py-12">
                            <div className="text-destructive mb-4">
                                <RefreshCw className="w-12 h-12 mx-auto mb-4" />
                                <h3 className="font-heading font-semibold mb-2">Failed to load admins</h3>
                                <p className="text-muted-foreground">There was an error loading the admins list.</p>
                                <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                                    <RefreshCw className="w-4 h-4 mr-2" />
                                    Retry
                                </Button>
                            </div>
                        </div>
                        : data.length === 0 && !isLoading
                            ?
                            <div className="text-center py-12">
                                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                                <h3 className="font-heading font-semibold mb-2">No admins found</h3>
                                <p className="text-muted-foreground">Try adjusting your search criteria or add a new admin.</p>
                                <Button variant="secondary" className="mt-4">
                                    <Plus className="w-4 h-4" />
                                    Add First Admin
                                </Button>
                            </div>
                            :
                            <>
                                <div className="rounded-md border bg-card">
                                    <Table>
                                        <TableHeader>
                                            {table.getHeaderGroups().map((headerGroup) => (
                                                <TableRow key={headerGroup.id}>
                                                    {headerGroup.headers.map((header) => (
                                                        <TableHead key={header.id} className="px-6 py-4 font-semibold">
                                                            {header.isPlaceholder
                                                                ? null
                                                                : flexRender(header.column.columnDef.header, header.getContext())}
                                                        </TableHead>
                                                    ))}
                                                </TableRow>
                                            ))}
                                        </TableHeader>
                                        <TableBody>
                                            {table.getRowModel().rows?.length ? (
                                                table.getRowModel().rows.map((row) => (
                                                    <TableRow
                                                        key={row.id}
                                                        className="cursor-pointer hover:bg-muted/50"
                                                    >
                                                        {row.getVisibleCells().map((cell) => (
                                                            <TableCell key={cell.id} className="px-6 py-4">
                                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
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
                                <div className="flex items-center justify-end space-x-2 py-4 px-6">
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
                    }
                </CardContent>
            </Card>
        </PageContainer>
    );
};

export default AdminsPage;