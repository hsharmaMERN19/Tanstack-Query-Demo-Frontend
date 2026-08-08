import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Building, Settings, X, MapPin } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/types';
import { GetProviderDetail } from '@/lib/ActualQueryProvider';

interface ProviderDetailsModalProps { providerId: string | null; setProviderId: (id: string | null) => void; }

export function ProviderDetailsModal({ providerId, setProviderId }: ProviderDetailsModalProps) {
    const { token } = useSelector((state: RootState) => ({ token: state.token }));

    const { data: providerData, isLoading, isError, isRefetching } = useQuery({
        queryKey: ['Provider-Detail', providerId],
        queryFn: () => GetProviderDetail(providerId as string, token),
        enabled: !!providerId && token !== "",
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
                                    {isLoading || isRefetching ? 'Loading...' : providerData?.name || 'Provider Details'}
                                </h2>
                                <p className="text-muted-foreground">
                                    {isLoading || isRefetching ? 'Fetching details...' : `NPI: ${providerData?.npi}`}
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setProviderId(null)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Loading State */}

                    {/* Error State */}
                    {
                        isError &&
                        <div className="text-center py-12">
                            <p className="text-destructive">Failed to load provider details</p>
                            <Button variant="outline" className="mt-4" onClick={() => setProviderId(null)}>
                                Close
                            </Button>
                        </div>
                    }

                    {/* Content */}
                    {
                        providerData &&
                        <div className="space-y-6">
                            {/* Status and Quick Info */}
                            <div className="flex flex-wrap gap-4 items-center">
                                {getStatusBadge(providerData.status)}
                                <Badge variant="outline">Tax ID: {providerData.taxId}</Badge>
                                <Badge variant="outline">NPI: {providerData.npi}</Badge>
                                <Badge variant="outline">Payer ID: {providerData.payerAssignedId}</Badge>
                            </div>

                            {/* Provider Details */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Settings className="w-5 h-5" />
                                        Provider Details
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Provider Name</p>
                                            <p className="font-medium">{providerData.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Tax ID</p>
                                            <p className="font-medium">{providerData.taxId}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">NPI</p>
                                            <p className="font-medium">{providerData.npi}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Payer Assigned Provider ID</p>
                                            <p className="font-medium">{providerData.payerAssignedId}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Status</p>
                                            <p className="font-medium">{providerData.status}</p>
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Created</p>
                                            <p className="font-medium">{providerData.createdAt}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
                                            <p className="font-medium">{providerData.updatedAt}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Address Information */}
                            {providerData.address && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <MapPin className="w-5 h-5" />
                                            Address Information
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">Locality/Area</p>
                                                <p className="font-medium">{providerData.address.area}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">City</p>
                                                <p className="font-medium">{providerData.address.city}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">State</p>
                                                <p className="font-medium">{providerData.address.state}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">Country</p>
                                                <p className="font-medium">{providerData.address.country}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">Pincode</p>
                                                <p className="font-medium">{providerData.address.pincode}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    }
                </div>
            </div>
        </div>
    );
}


