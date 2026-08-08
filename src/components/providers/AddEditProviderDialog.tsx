import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/types';
import { CreateProvider, GetProviderDetail, UpdateProvider } from '@/lib/ActualQueryProvider';

// Following actual API structure from controller
type FormType = {
    name: string;
    taxId: string;
    npi: string;
    payerAssignedId: string;
    address: {
        area: string;
        city: string;
        state: string;
        country: string;
        pincode: string;
    };
}

interface AddEditProviderDialogProps { visible: string | null; setVisible: (value: string | null) => void; }

export default function AddEditProviderDialog({ visible, setVisible }: AddEditProviderDialogProps) {
    const { toast } = useToast();
    const { token } = useSelector((state: RootState) => ({ token: state.token }));
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [form, setForm] = useState<FormType>({
        name: '',
        taxId: '',
        npi: '',
        payerAssignedId: '',
        address: {
            area: '',
            city: '',
            state: '',
            country: '',
            pincode: ''
        }
    });

    const { data: initData, isSuccess: initDataFetched, isLoading: initDataFetching, isRefetching, refetch } = useQuery({
        queryKey: ['Provider-Detail', visible],
        queryFn: () => GetProviderDetail(visible as string, token),
        enabled: token !== "" && visible !== "",
        refetchOnWindowFocus: true
    });
    useEffect(() => { visible !== null && refetch() }, [visible])

    // Reset form when modal closes
    useEffect(() => {
        if (visible === null) {
            setForm({ 
                name: '', 
                taxId: '', 
                npi: '', 
                payerAssignedId: '', 
                address: { area: '', city: '', state: '', country: '', pincode: '' } 
            });
            setErrors({});
        }
    }, [visible]);

    // Initialize form data when editing (following User pattern)
    useEffect(() => {
        if (initDataFetched && initData) {
            setForm({
                name: initData.name || '',
                taxId: initData.taxId || '',
                npi: initData.npi || '',
                payerAssignedId: initData.payerAssignedId || '',
                address: {
                    area: initData.address?.area || '',
                    city: initData.address?.city || '',
                    state: initData.address?.state || '',
                    country: initData.address?.country || '',
                    pincode: initData.address?.pincode || ''
                }
            });
        }
    }, [initDataFetched, initData]);

    // Validation function (following API requirements)
    function validateForm(data: FormType) {
        let err: { [key: string]: string } = {};

        // Required field validation based on controller
        if (!data.name.trim()) err.name = 'Provider Name is Required';
        if (!data.taxId.trim()) err.taxId = 'Tax ID is Required';
        if (!data.npi.trim()) err.npi = 'NPI is Required';
        if (!data.payerAssignedId.trim()) err.payerAssignedId = 'Payer assigned Provider ID is Required';
        
        // Address validation
        if (data.address) {
            if (!data.address.area.trim()) err.area = 'Locality/Area is Required';
            if (!data.address.city.trim()) err.city = 'City is Required';
            if (!data.address.state.trim()) err.state = 'State is Required';
            if (!data.address.country.trim()) err.country = 'Country is Required';
            if (!data.address.pincode.trim()) err.pincode = 'Pincode is Required';
        }

        setErrors(err);
        return Object.keys(err).length === 0;
    }

    // Submit handler (following User pattern)
    function handleSubmit(event: React.FormEvent) {
        event.preventDefault();

        const isValid = validateForm(form);
        if (!isValid) return;

        if (visible === "") create();
        else update();
    }

    // Create mutation
    const { mutate: create, isPending: pendingCreation } = useMutation({
        mutationFn: () => CreateProvider(form, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: () => {
            toast({
                title: "Provider Created",
                description: "New provider has been successfully created."
            });
            setVisible(null);
        }
    });

    // Update mutation
    const { mutate: update, isPending: pendingUpdate } = useMutation({
        mutationFn: () => UpdateProvider({ id: visible as string, ...form }, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: () => {
            toast({
                title: "Provider Updated",
                description: "Provider has been successfully updated."
            });
            setVisible(null);
        }
    });

    return (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">

            <form onSubmit={handleSubmit} className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <div className="bg-background rounded-lg shadow-lg p-6 mx-4">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-semibold">
                            {visible === "" ? 'Add New Provider' : 'Edit Provider'}
                        </h2>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => setVisible(null)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Form Content */}
                    <div className="space-y-6">
                        {/* Basic Information */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-medium">Basic Information</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Provider Name *</Label>
                                    <Input
                                        id="name"
                                        placeholder="Enter provider name"
                                        value={form.name}
                                        onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                                        className={errors.name ? "border-destructive" : ""}
                                    />
                                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="taxId">Tax ID *</Label>
                                    <Input
                                        id="taxId"
                                        placeholder="Enter tax ID"
                                        value={form.taxId}
                                        onChange={(e) => setForm(prev => ({ ...prev, taxId: e.target.value }))}
                                        className={errors.taxId ? "border-destructive" : ""}
                                    />
                                    {errors.taxId && <p className="text-sm text-destructive">{errors.taxId}</p>}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="npi">NPI *</Label>
                                    <Input
                                        id="npi"
                                        placeholder="Enter NPI"
                                        value={form.npi}
                                        onChange={(e) => setForm(prev => ({ ...prev, npi: e.target.value }))}
                                        className={errors.npi ? "border-destructive" : ""}
                                    />
                                    {errors.npi && <p className="text-sm text-destructive">{errors.npi}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="payerAssignedId">Payer Assigned Provider ID *</Label>
                                    <Input
                                        id="payerAssignedId"
                                        placeholder="Enter payer assigned provider ID"
                                        value={form.payerAssignedId}
                                        onChange={(e) => setForm(prev => ({ ...prev, payerAssignedId: e.target.value }))}
                                        className={errors.payerAssignedId ? "border-destructive" : ""}
                                    />
                                    {errors.payerAssignedId && <p className="text-sm text-destructive">{errors.payerAssignedId}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Address Information */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-medium">Address Information</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="area">Locality/Area *</Label>
                                    <Input
                                        id="area"
                                        placeholder="Enter locality/area"
                                        value={form.address.area}
                                        onChange={(e) => setForm(prev => ({ 
                                            ...prev, 
                                            address: { ...prev.address, area: e.target.value } 
                                        }))}
                                        className={errors.area ? "border-destructive" : ""}
                                    />
                                    {errors.area && <p className="text-sm text-destructive">{errors.area}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="city">City *</Label>
                                    <Input
                                        id="city"
                                        placeholder="Enter city"
                                        value={form.address.city}
                                        onChange={(e) => setForm(prev => ({ 
                                            ...prev, 
                                            address: { ...prev.address, city: e.target.value } 
                                        }))}
                                        className={errors.city ? "border-destructive" : ""}
                                    />
                                    {errors.city && <p className="text-sm text-destructive">{errors.city}</p>}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="state">State *</Label>
                                    <Input
                                        id="state"
                                        placeholder="Enter state"
                                        value={form.address.state}
                                        onChange={(e) => setForm(prev => ({ 
                                            ...prev, 
                                            address: { ...prev.address, state: e.target.value } 
                                        }))}
                                        className={errors.state ? "border-destructive" : ""}
                                    />
                                    {errors.state && <p className="text-sm text-destructive">{errors.state}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="country">Country *</Label>
                                    <Input
                                        id="country"
                                        placeholder="Enter country"
                                        value={form.address.country}
                                        onChange={(e) => setForm(prev => ({ 
                                            ...prev, 
                                            address: { ...prev.address, country: e.target.value } 
                                        }))}
                                        className={errors.country ? "border-destructive" : ""}
                                    />
                                    {errors.country && <p className="text-sm text-destructive">{errors.country}</p>}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="pincode">Pincode *</Label>
                                    <Input
                                        id="pincode"
                                        placeholder="Enter pincode"
                                        value={form.address.pincode}
                                        onChange={(e) => setForm(prev => ({ 
                                            ...prev, 
                                            address: { ...prev.address, pincode: e.target.value } 
                                        }))}
                                        className={errors.pincode ? "border-destructive" : ""}
                                    />
                                    {errors.pincode && <p className="text-sm text-destructive">{errors.pincode}</p>}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                        <Button type="button" variant="outline" onClick={() => setVisible(null)} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="flex-1"
                            disabled={pendingCreation || pendingUpdate}
                        >
                            {pendingCreation || pendingUpdate
                                ? (visible === "" ? 'Creating...' : 'Updating...')
                                : (visible === "" ? 'Create Provider' : 'Update Provider')
                            }
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
};


