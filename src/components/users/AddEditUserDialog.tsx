import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/reducers';
import { CreateUser, UpdateUser, GetUserDetails } from '@/lib/ActualQueryProvider';

type FormType = {
    name: string;
    email: string;
    mobile: string;
    location: string;
    role: 'PRACTICE ADMIN' | 'RCM USER';
    joinDate: string;
}

interface AddEditUserDialogProps {
    visible: string | null;
    setVisible: (value: string | null) => void;
}

export default function AddEditUserDialog({ visible, setVisible }: AddEditUserDialogProps) {
    const { toast } = useToast();
    const { token } = useSelector((state: RootState) => ({ token: state.token }));
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [form, setForm] = useState<FormType>({
        name: '',
        email: '',
        mobile: '',
        location: '',
        role: 'RCM USER',
        joinDate: new Date().toISOString().split('T')[0]
    });

    // Conditional fetch for edit mode (following ClientModel pattern)
    const { data: initData, isSuccess: initDataFetched, isLoading: initDataFetching, isRefetching } = useQuery({
        queryKey: ['User-Detail', visible],
        queryFn: () => GetUserDetails(visible as string, token),
        enabled: token !== "" && visible !== "",
        refetchOnWindowFocus: true
    });

    // Reset form when modal closes
    useEffect(() => {
        if (visible === null) {
            setForm({ name: '', email: '', mobile: '', location: '', role: 'RCM USER', joinDate: new Date().toISOString().split('T')[0] });
            setErrors({});
        }
    }, [visible]);

    // Initialize form data when editing (following ClientModel pattern)
    useEffect(() => {
        if (initDataFetched) {
            setForm({
                name: initData?.name || '',
                email: initData?.email || '',
                mobile: initData?.mobile || '',
                location: initData?.location || '',
                role: ((initData?.role as string) === 'PRACTICE ADMIN' ? 'PRACTICE ADMIN' : 'RCM USER'),
                joinDate: initData?.createdAt ? new Date(initData.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
            });
        }
    }, [initDataFetched]);

    // Validation function (following ClientModel ErrorHandler pattern)
    function validateForm(data: FormType) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const mobileRegex = /^\d{10}$/;
        let err: { [key: string]: string } = {};

        Object.entries(data).forEach(([key, value]) => {
            if (typeof value === "string") {
                if (key === "email" && !emailRegex.test(value)) err[key] = `Email is Invalid`;
                if (key === "mobile" && (value === "" || !mobileRegex.test(value.replace(/\D/g, '')))) err[key] = `Mobile number is Invalid`;
                if (value === "") {
                    err[key] = `${key} cannot be empty`;
                }
            }
        });

        setErrors(err);
        return Object.keys(err).length === 0;
    }

    function handleSubmit(event: React.FormEvent) {
        event.preventDefault();

        const isValid = validateForm(form);
        if (!isValid) return;

        if (visible === "") create();
        else update();
    }

    // Create mutation
    const { mutate: create, isPending: pendingCreation } = useMutation({
        mutationFn: () => CreateUser(form, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: () => {
            toast({
                title: "User Created",
                description: "New user has been successfully created."
            });
            setVisible(null);
        }
    });

    // Update mutation
    const { mutate: update, isPending: pendingUpdate } = useMutation({
        mutationFn: () => UpdateUser({ id: visible as string, ...form }, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: () => {
            toast({
                title: "User Updated",
                description: "User has been successfully updated."
            });
            setVisible(null);
        }
    });

    return (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" style={{ margin: 0, width: '100vw', height: '100vh' }}>

            <form onSubmit={handleSubmit} className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="bg-background rounded-lg shadow-lg p-6 mx-4">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-semibold">
                            {visible === "" ? 'Add New User' : 'Edit User'}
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
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-lg">Basic Information</CardTitle>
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
                                        <Label htmlFor="mobile">Mobile Number</Label>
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
                                        <Label htmlFor="joinDate">Join Date *</Label>
                                        <Input
                                            id="joinDate"
                                            type="date"
                                            value={form.joinDate}
                                            onChange={(e) => setForm(prev => ({ ...prev, joinDate: e.target.value }))}
                                            className={errors.joinDate ? "border-destructive" : ""}
                                        />
                                        {errors.joinDate && <p className="text-sm text-destructive">{errors.joinDate}</p>}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="location">Address *</Label>
                                    <Input
                                        id="location"
                                        placeholder="Enter full address"
                                        value={form.location}
                                        onChange={(e) => setForm(prev => ({ ...prev, location: e.target.value }))}
                                        className={errors.location ? "border-destructive" : ""}
                                    />
                                    {errors.location && <p className="text-sm text-destructive">{errors.location}</p>}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Role Selection */}
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-lg">Role Selection</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="role">Role *</Label>
                                    <Select
                                        value={form.role}
                                        onValueChange={(value: FormType['role']) =>
                                            setForm(prev => ({ ...prev, role: value }))
                                        }
                                    >
                                        <SelectTrigger className={errors.role ? "border-destructive" : ""}>
                                            <SelectValue placeholder="Select role" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="PRACTICE ADMIN">PRACTICE ADMIN</SelectItem>
                                            <SelectItem value="RCM USER">RCM USER</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.role && <p className="text-sm text-destructive">{errors.role}</p>}
                                </div>
                            </CardContent>
                        </Card>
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
                            {
                                pendingCreation || pendingUpdate
                                    ? (visible === "" ? 'Creating...' : 'Updating...')
                                    : (visible === "" ? 'Create User' : 'Update User')
                            }
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}