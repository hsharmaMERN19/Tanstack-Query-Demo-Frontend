import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/types';
import { CreatePayer, GetPayerDetail, UpdatePayer } from '@/lib/ActualQueryProvider';

// Following actual API structure from controller
type FormType = {
    payerId: string;
    name: string;
    transType: string;
    mode: string;
    rebateTier: string;
}

interface AddEditPayerDialogProps { visible: string | null; setVisible: (value: string | null) => void; }

export default function AddEditPayerDialog({ visible, setVisible }: AddEditPayerDialogProps) {
    const { toast } = useToast();
    const { token } = useSelector((state: RootState) => ({ token: state.token }));
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [form, setForm] = useState<FormType>({
        payerId: '',
        name: '',
        transType: '',
        mode: '',
        rebateTier: ''
    });

    const { data: initData, isSuccess: initDataFetched, isLoading: initDataFetching, isRefetching, refetch } = useQuery({
        queryKey: ['Payer-Detail', visible],
        queryFn: () => GetPayerDetail(visible, token),
        enabled: token !== "" && visible !== "",
        refetchOnWindowFocus: true
    });
    useEffect(() => { visible !== null && refetch() }, [visible])

    // Reset form when modal closes
    useEffect(() => {
        if (visible === null) {
            setForm({ payerId: '', name: '', transType: '', mode: '', rebateTier: '' });
            setErrors({});
        }
    }, [visible]);

    // Initialize form data when editing (following User pattern)
    useEffect(() => {
        if (initDataFetched && initData) {
            setForm({
                payerId: initData.payerId || '',
                name: initData.name || '',
                transType: initData.transType || '',
                mode: initData.mode || '',
                rebateTier: initData.rebateTier || ''
            });
        }
    }, [initDataFetched, initData]);

    // Validation function (following API requirements)
    function validateForm(data: FormType) {
        let err: { [key: string]: string } = {};

        // Required field validation based on controller
        if (!data.payerId.trim()) err.payerId = 'Payer ID is Required';
        if (!data.name.trim()) err.name = 'Payer Name is Required';
        if (!data.transType.trim()) err.transType = 'Transaction Type is Required';
        if (!data.mode.trim()) err.mode = 'Mode is Required';
        if (!data.rebateTier.trim()) err.rebateTier = 'Rebate Tier is Required';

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
        mutationFn: () => CreatePayer(form, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: () => {
            toast({
                title: "Payer Created",
                description: "New payer has been successfully created."
            });
            setVisible(null);
        }
    });

    // Update mutation
    const { mutate: update, isPending: pendingUpdate } = useMutation({
        mutationFn: () => UpdatePayer({ id: visible as string, ...form }, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: () => {
            toast({
                title: "Payer Updated",
                description: "Payer has been successfully updated."
            });
            setVisible(null);
        }
    });

    return (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">

            <form onSubmit={handleSubmit} className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="bg-background rounded-lg shadow-lg p-6 mx-4">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-semibold">
                            {visible === "" ? 'Add New Payer' : 'Edit Payer'}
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
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="payerId">Payer ID *</Label>
                                <Input
                                    id="payerId"
                                    placeholder="Enter payer ID"
                                    value={form.payerId}
                                    onChange={(e) => setForm(prev => ({ ...prev, payerId: e.target.value }))}
                                    className={errors.payerId ? "border-destructive" : ""}
                                />
                                {errors.payerId && <p className="text-sm text-destructive">{errors.payerId}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="name">Payer Name *</Label>
                                <Input
                                    id="name"
                                    placeholder="Enter payer name"
                                    value={form.name}
                                    onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                                    className={errors.name ? "border-destructive" : ""}
                                />
                                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="transType">Transaction Type *</Label>
                                <Select
                                    value={form.transType}
                                    onValueChange={(value) => setForm(prev => ({ ...prev, transType: value }))}
                                >
                                    <SelectTrigger className={errors.transType ? "border-destructive" : ""}>
                                        <SelectValue placeholder="Select transaction type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="CLAIMS">Claims</SelectItem>
                                        <SelectItem value="ELIGIBILITY">Eligibility</SelectItem>
                                        <SelectItem value="PRIOR_AUTH">Prior Authorization</SelectItem>
                                        <SelectItem value="REMITTANCE">Remittance</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.transType && <p className="text-sm text-destructive">{errors.transType}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="mode">Mode *</Label>
                                <Select
                                    value={form.mode}
                                    onValueChange={(value) => setForm(prev => ({ ...prev, mode: value }))}
                                >
                                    <SelectTrigger className={errors.mode ? "border-destructive" : ""}>
                                        <SelectValue placeholder="Select mode" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="BATCH">Batch</SelectItem>
                                        <SelectItem value="REAL_TIME">Real Time</SelectItem>
                                        <SelectItem value="HYBRID">Hybrid</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.mode && <p className="text-sm text-destructive">{errors.mode}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="rebateTier">Rebate Tier *</Label>
                            <Select
                                value={form.rebateTier}
                                onValueChange={(value) => setForm(prev => ({ ...prev, rebateTier: value }))}
                            >
                                <SelectTrigger className={errors.rebateTier ? "border-destructive" : ""}>
                                    <SelectValue placeholder="Select rebate tier" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="TIER_1">Tier 1</SelectItem>
                                    <SelectItem value="TIER_2">Tier 2</SelectItem>
                                    <SelectItem value="TIER_3">Tier 3</SelectItem>
                                    <SelectItem value="PREMIUM">Premium</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.rebateTier && <p className="text-sm text-destructive">{errors.rebateTier}</p>}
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
                                : (visible === "" ? 'Create Payer' : 'Update Payer')
                            }
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
};