import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Building, Settings, X } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/types';
import { GetPayerDetail } from '@/lib/ActualQueryProvider';

interface PayerDetailsModalProps { payerId: string | null; setPayerId: (id: string | null) => void; }

export function PayerDetailsModal({ payerId, setPayerId }: PayerDetailsModalProps) {
    const { token } = useSelector((state: RootState) => ({ token: state.token }));

    const { data: payerData, isLoading, isError, isRefetching } = useQuery({
        queryKey: ['Payer-Detail', payerId],
        queryFn: () => GetPayerDetail(payerId as string, token),
        enabled: !!payerId && token !== "",
        refetchOnWindowFocus: true
    });

    function getStatusBadge(status: boolean) {
        return status ? (
            <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100">
                Active
            </Badge>
        ) : (
            <Badge variant="secondary" className="bg-red-100 text-red-800 hover:bg-red-100">
                Inactive
            </Badge>
        );
    }

    function getTransTypeBadge(transType: string) {
        const colorMap: { [key: string]: string } = {
            'CLAIMS': 'bg-blue-100 text-blue-800 hover:bg-blue-100',
            'ELIGIBILITY': 'bg-green-100 text-green-800 hover:bg-green-100',
            'PRIOR_AUTH': 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100',
            'REMITTANCE': 'bg-purple-100 text-purple-800 hover:bg-purple-100'
        };

        return (
            <Badge variant="secondary" className={colorMap[transType] || 'bg-gray-100 text-gray-800'}>
                {transType}
            </Badge>
        );
    }

    return (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">
            <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <div className="bg-background rounded-lg shadow-lg p-6 mx-4">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
                                <Building className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-semibold">
                                    {isLoading || isRefetching ? 'Loading...' : payerData?.name || 'Payer Details'}
                                </h2>
                                <p className="text-muted-foreground">
                                    {isLoading || isRefetching ? 'Fetching details...' : `ID: ${payerData?.payerId}`}
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setPayerId(null)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Loading State */}

                    {/* Error State */}
                    {
                        isError &&
                        <div className="text-center py-12">
                            <p className="text-destructive">Failed to load payer details</p>
                            <Button variant="outline" className="mt-4" onClick={() => setPayerId(null)}>
                                Close
                            </Button>
                        </div>
                    }

                    {/* Content */}
                    {
                        payerData &&
                        <div className="space-y-6">
                            {/* Status and Quick Info */}
                            <div className="flex flex-wrap gap-4 items-center">
                                {getStatusBadge(payerData.status)}
                                {getTransTypeBadge(payerData.transType)}
                                <Badge variant="outline">Mode: {payerData.mode}</Badge>
                                <Badge variant="outline">Tier: {payerData.rebateTier}</Badge>
                            </div>

                            {/* Payer Details */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Settings className="w-5 h-5" />
                                        Payer Details
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Payer ID</p>
                                            <p className="font-medium">{payerData.payerId}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Payer Name</p>
                                            <p className="font-medium">{payerData.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Transaction Type</p>
                                            <p className="font-medium">{payerData.transType}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Processing Mode</p>
                                            <p className="font-medium">{payerData.mode}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Rebate Tier</p>
                                            <p className="font-medium">{payerData.rebateTier}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Status</p>
                                            <p className="font-medium">{payerData.status}</p>
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Created</p>
                                            <p className="font-medium">{payerData.createdAt}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
                                            <p className="font-medium">{payerData.updatedAt}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    }
                </div>
            </div>
        </div>
    );
}