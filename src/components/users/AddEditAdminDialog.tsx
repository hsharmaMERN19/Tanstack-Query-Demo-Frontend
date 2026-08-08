import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { X } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/types';
import { PracticeFilteredList, CreateAdmin, UpdateAdmin, GetAdminDetails } from '@/lib/ActualQueryProvider';

type AdminFormType = {
    name: string;
    email: string;
    mobile: string;
    location: string;
    role: 'SUPER ADMIN' | 'AH ADMIN' | 'AH ASSOCIATE';
    organisations: string[];
}

interface AddEditAdminDialogProps { visible: string | null; setVisible: (value: string | null) => void; }

export default function AddEditAdminDialog({ visible, setVisible }: AddEditAdminDialogProps) {
    const { toast } = useToast();
    const { token, user } = useSelector((state: RootState) => ({ token: state.token, user: state.user }));
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [form, setForm] = useState<AdminFormType>({
        name: '',
        email: '',
        mobile: '',
        location: '',
        role: 'AH ASSOCIATE',
        organisations: []
    });

    // Mock organizations data (in real app, this would come from an API)
    const { data: practiceList, isSuccess: practiceListFetched, isLoading: practiceListFetching, isRefetching: practiceListRefetching, refetch: practiceListRefetch } = useQuery({
        queryKey: ['Practice-List-Filtered'],
        queryFn: () => PracticeFilteredList(token),
        enabled: token !== "" && visible !== "",
        refetchOnWindowFocus: true
    });
    useEffect(() => { visible !== null && practiceListRefetch() }, [visible])

    // Reset form when modal closes
    useEffect(() => {
        if (visible === null) {
            setForm({ name: '', email: '', mobile: '', location: '', role: 'AH ASSOCIATE', organisations: [] });
            setErrors({});
        }
    }, [visible]);

    const { data: initData, isSuccess: initDataFetched, isLoading: initDataFetching, isRefetching, refetch } = useQuery({
        queryKey: ['Admin-Detail', visible],
        queryFn: () => GetAdminDetails(visible as string, token),
        enabled: token !== "" && visible !== "" && visible !== null,
        refetchOnWindowFocus: true
    });
    useEffect(() => { visible !== null && visible !== "" && refetch() }, [visible])

    useEffect(() => {
        if (initDataFetched && !isRefetching && visible !== "" && visible !== null) {
            setForm({
                name: initData?.name || '',
                email: initData?.email || '',
                mobile: initData?.mobile || '',
                location: initData?.location || '',
                role: initData?.role || 'AH ASSOCIATE',
                organisations: initData?.organisations?.map((org: any) => org._id) || []
            });
            setErrors({});
        }
    }, [initDataFetched]);

    // Validation function
    function validateForm(data: AdminFormType) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const mobileRegex = /^\d{10}$/;
        let err: { [key: string]: string } = {};

        if (!data.name.trim()) err.name = "Name cannot be empty";
        if (!data.email.trim()) err.email = "Email cannot be empty";
        else if (!emailRegex.test(data.email)) err.email = "Email is invalid";
        if (!data.mobile.trim()) err.mobile = "Mobile number cannot be empty";
        else if (!mobileRegex.test(data.mobile.replace(/\D/g, ''))) err.mobile = "Mobile number is invalid";
        if (!data.location.trim()) err.location = "Location cannot be empty";
        if (!data.role) err.role = "Role must be selected";
        if (data.organisations.length === 0) err.organisations = "At least one practice must be selected";

        setErrors(err);
        return Object.keys(err).length === 0;
    }

    // Handle organization selection
    function handleOrganizationChange(orgId: string, checked: boolean) {
        setForm(prev => ({
            ...prev,
            organisations: checked ? [...prev.organisations, orgId] : prev.organisations.filter(id => id !== orgId)
        }));
    }

    // Submit handler
    function handleSubmit(event: React.FormEvent) {
        event.preventDefault();

        const isValid = validateForm(form);
        if (!isValid) return;

        if (visible === "") create();
        else update();
    }
    const { mutate: create, isPending: pendingCreation } = useMutation({
        mutationFn: () => CreateAdmin(form, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: () => {
            toast({
                title: "Admin Created",
                description: "Admin has been successfully created."
            });
            setVisible(null);
        }
    });

    const { mutate: update, isPending: pendingUpdate } = useMutation({
        mutationFn: () => UpdateAdmin({ id: visible as string, ...form }, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: () => {
            toast({
                title: "Admin Updated",
                description: "Admin has been successfully updated."
            });
            setVisible(null);
        }
    });

    return (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" style={{ margin: 0, width: '100vw', height: '100vh' }}>
            <div className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-background rounded-lg shadow-lg">
                {/* Header - Fixed */}
                <div className="flex justify-between items-center p-6 border-b flex-shrink-0">
                    <h2 className="text-xl font-semibold">
                        {visible === "" ? 'Add New Admin' : 'Edit Admin'}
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


                {/* Scrollable Content */}
                <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
                    <div className="flex-1 overflow-y-auto p-6">
                        <div className="space-y-6">
                            {/* Basic Information */}
                            <Card>
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-lg">Admin Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Full Name *</Label>
                                            <Input
                                                id="name"
                                                placeholder="Enter full name"
                                                value={form.name}
                                                onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                                                className={errors.name ? "border-destructive" : ""}
                                            />
                                            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email Address *</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="Enter email address"
                                                value={form.email}
                                                onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                                                className={errors.email ? "border-destructive" : ""}
                                            />
                                            {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="mobile">Mobile Number *</Label>
                                            <Input
                                                id="mobile"
                                                placeholder="Enter mobile number"
                                                value={form.mobile}
                                                onChange={(e) => setForm(prev => ({ ...prev, mobile: e.target.value }))}
                                                className={errors.mobile ? "border-destructive" : ""}
                                            />
                                            {errors.mobile && <p className="text-sm text-destructive">{errors.mobile}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="location">Location *</Label>
                                            <Input
                                                id="location"
                                                placeholder="Enter location"
                                                value={form.location}
                                                onChange={(e) => setForm(prev => ({ ...prev, location: e.target.value }))}
                                                className={errors.location ? "border-destructive" : ""}
                                            />
                                            {errors.location && <p className="text-sm text-destructive">{errors.location}</p>}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Role & Practice Selection */}
                            <Card>
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-lg">Role & Practice Assignment</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="role">Admin Role *</Label>
                                        <Select
                                            value={form.role}
                                            onValueChange={(value: AdminFormType['role']) =>
                                                setForm(prev => ({ ...prev, role: value }))
                                            }
                                        >
                                            <SelectTrigger className={errors.role ? "border-destructive" : ""}>
                                                <SelectValue placeholder="Select admin role" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-background border z-50">
                                                {
                                                    user.role === 'SUPER ADMIN' &&
                                                    <>
                                                        <SelectItem value="SUPER ADMIN">SUPER ADMIN</SelectItem>
                                                        <SelectItem value="AH ADMIN">AH ADMIN</SelectItem>
                                                    </>
                                                }
                                                <SelectItem value="AH ASSOCIATE">AH ASSOCIATE</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.role && <p className="text-sm text-destructive">{errors.role}</p>}
                                    </div>

                                    {/* Role Description */}
                                    <div className="p-3 bg-muted/50 rounded-md">
                                        <p className="text-sm text-muted-foreground">
                                            {form.role === 'SUPER ADMIN' && "Full system access with all permissions"}
                                            {form.role === 'AH ADMIN' && "Administrative access to multiple organizations"}
                                            {form.role === 'AH ASSOCIATE' && "Limited access with basic permissions"}
                                        </p>
                                    </div>

                                    {/* Practice Selection */}
                                    
                                        <div className="space-y-2">
                                            <Label>Assigned Practices *</Label>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto border rounded-md p-3">
                                                {
                                                    practiceListFetched && practiceList.map((org) => {
                                                        return (
                                                            <div key={org._id} className="flex items-center space-x-2">
                                                                <Checkbox
                                                                    id={`org-${org._id}`}
                                                                    checked={form.organisations.includes(org._id)}
                                                                    onCheckedChange={(checked) =>
                                                                        handleOrganizationChange(org._id, checked as boolean)
                                                                    }
                                                                />
                                                                <Label htmlFor={`org-${org._id}`} className="text-sm font-normal">
                                                                    {org.name}
                                                                </Label>
                                                            </div>
                                                        )
                                                    })
                                                }
                                            </div>
                                            {errors.organisations && <p className="text-sm text-destructive">{errors.organisations}</p>}
                                            <p className="text-xs text-muted-foreground">
                                                Select one or more practices this admin will have access to
                                            </p>
                                        </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Actions - Fixed */}
                    <div className="flex flex-col sm:flex-row gap-3 p-6 border-t flex-shrink-0">
                        <Button type="button" variant="outline" onClick={() => setVisible(null)} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="flex-1"
                            disabled={pendingCreation || pendingUpdate}
                        >
                            {pendingCreation || pendingUpdate ? 'Processing...' : (visible === "" ? 'Create Admin' : 'Update Admin')}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}