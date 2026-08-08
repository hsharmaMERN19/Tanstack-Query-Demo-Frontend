import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from '@/components/ui/button';
import { Activity, ExternalLink, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { LoadingState } from '@/components/common/LoadingState';
import { EmptyState } from '@/components/common/EmptyState';
import { RootState } from "@/store/types";
import { GetAuditLogs } from "@/lib/ActualQueryProvider";
import { useNavigate } from "react-router-dom";
import { createColumnHelper, flexRender, getCoreRowModel, getSortedRowModel, useReactTable, type SortingState } from "@tanstack/react-table";
import { useToast } from "@/hooks/use-toast";

type AuditLogData = {
    timestamp: string;
    user: {
        name: string;
        email: string;
    };
    practice: string;
    action: string;
    details: string;
};

const RecentActivity = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const { token, user } = useSelector((state: RootState) => ({ token: state.token, user: state.user }));
    const [data, setData] = useState<AuditLogData[]>([]);
    const [sorting, setSorting] = useState<SortingState>([]);

    const columnHelper = createColumnHelper<AuditLogData>();

    const { data: responseData, isSuccess, isLoading, isError, error, isRefetching } = useQuery({
        queryKey: ['Recent-Activity'],
        queryFn: () => GetAuditLogs(token),
        enabled: token !== "",
        refetchOnWindowFocus: true
    });

    // Data processing
    useEffect(() => {
        if (isSuccess && !isRefetching) {
            let filteredData: AuditLogData[] = [];
            if (user?.role === 'SUPER ADMIN') filteredData = responseData?.all || [];
            if (user?.role === 'AH ADMIN' || user?.role === 'AH ASSOCIATE') filteredData = responseData?.own || [];
            if (user?.role === 'PRACTICE ADMIN') filteredData = responseData?.org || [];
            
            // Limit to 8 most recent entries
            const recentData = filteredData.slice(0, 8);
            setData(recentData);
        }
    }, [isSuccess, isRefetching, responseData, user?.role]);

    // Error handling
    useEffect(() => {
        if (isError) {
            toast({
                title: "Error",
                description: (error as any)?.response?.data?.message || error.message,
                variant: "destructive",
            });
        }
    }, [isError, error, toast]);

    const getInitials = (name: string) => {
        return name.split(' ').map(word => word.charAt(0)).join('').toUpperCase().slice(0, 2);
    };

    // Table columns definition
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
                <span className="font-mono text-xs">
                    {getValue()}
                </span>
            )
        }),
        columnHelper.accessor((row) => row.user.name, {
            id: 'user',
            header: ({ column }) => (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="h-auto p-0 font-semibold hover:bg-transparent">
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
            cell: ({ row }) => {
                const log = row.original;
                return (
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-medium text-sm">
                            {getInitials(log.user.name)}
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{log.user.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{log.user.email}</p>
                        </div>
                    </div>
                );
            }
        }),
        columnHelper.accessor('practice', {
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
                <span className="font-mono text-sm">{getValue() || '-'}</span>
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
                <span className="font-mono text-sm text-muted-foreground">
                    {getValue()}
                </span>
            )
        })
    ];

    // Table configuration
    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            columnVisibility: {
                "practice": (user?.role !== 'PRACTICE ADMIN')
            }
        },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        initialState: {
            sorting: [{ id: "timestamp", desc: true }]
        }
    });

    if (isLoading) {
        return (
            <div className="relative overflow-hidden rounded-lg border border-border bg-card" style={{ borderLeftColor: 'hsl(var(--border-accent))' }}>
                {/* Golden left border accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: 'hsl(var(--border-accent))' }} />

                <div className="flex flex-row items-center justify-between p-6 pb-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                        <Activity className="w-5 h-5" />
                        Recent Activity
                    </h3>
                </div>
                <div className="px-6 pb-6">
                    <LoadingState message="Loading recent activity..." size="sm" />
                </div>
            </div>
        );
    }

    return (
        <div className="relative overflow-hidden rounded-lg border border-border bg-card" style={{ borderLeftColor: 'hsl(var(--border-accent))' }}>
            {/* Golden left border accent */}
            <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: 'hsl(var(--border-accent))' }} />

            <div className="flex flex-row items-center justify-between p-4 xs:p-5 sm:p-6 pb-3 xs:pb-4">
                <h3 className="text-base xs:text-lg font-semibold flex items-center gap-2">
                    <Activity className="w-4 h-4 xs:w-5 xs:h-5" />
                    <span className="hidden xs:inline">Recent Activity</span>
                    <span className="xs:hidden">Activity</span>
                </h3>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate('/audit-logs')}
                    className="text-xs xs:text-sm h-7 xs:h-8 px-2 xs:px-3"
                >
                    <span className="hidden xs:inline">View All</span>
                    <span className="xs:hidden">All</span>
                </Button>
            </div>
            <div className="px-4 xs:px-5 sm:px-6 pb-4 xs:pb-5 sm:pb-6">
                {isError ? (
                    <EmptyState
                        icon={Activity}
                        title="Failed to load activity"
                        description="There was an error loading recent activity."
                    />
                ) : data.length === 0 ? (
                    <EmptyState
                        icon={Activity}
                        title="No recent activity"
                        description="No recent activity available at this time."
                    />
                ) : (
                    <div className="rounded-md border border-border">
                        <Table>
                            <TableHeader>
                                {table.getHeaderGroups().map((headerGroup) => (
                                    <TableRow key={headerGroup.id}>
                                        {headerGroup.headers.map((header) => (
                                            <TableHead key={header.id} className="font-semibold text-xs xs:text-sm">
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
                                        <TableRow key={row.id} className="hover:bg-muted/50">
                                            {row.getVisibleCells().map((cell) => (
                                                <TableCell key={cell.id} className="text-xs xs:text-sm break-words">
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
                                        <TableCell colSpan={columns.length} className="h-24 text-center text-xs xs:text-sm">
                                            No results.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RecentActivity;