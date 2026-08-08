import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { RootState } from "@/store/types";
import { CreatePractice, GetPracticeDetail, UpdatePractice } from "@/lib/ActualQueryProvider";

type FormType = {
    name: string;
    email: string;
    mobile: string;
    address: {
        area: string;
        city: string;
        state: string;
        country: string;
        pincode: string;
    };
    npi: string;
    taxId: string;
    specialities: {
        primary: string[];
        secondary: string[];
    };
}

interface PracticeDialogProps { visible: string | null; setVisible: (value: string | null) => void; }

export const PracticeDialog = ({ visible, setVisible }: PracticeDialogProps) => {
    const { toast } = useToast();
    const { token } = useSelector((state: RootState) => ({ token: state.token }));
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [form, setForm] = useState<FormType>({
        name: '',
        email: '',
        mobile: '',
        address: {
            area: '',
            city: '',
            state: '',
            country: '',
            pincode: ''
        },
        npi: '',
        taxId: '',
        specialities: {
            primary: [],
            secondary: []
        }
    });

    // Fetch existing data
    const { data: initData, isSuccess: initDataFetched, isLoading: initDataFetching, isRefetching, refetch } = useQuery({
        queryKey: ['Practice-Detail', visible],
        queryFn: () => GetPracticeDetail(visible as string, token),
        enabled: visible !== "" && token !== "",
        refetchOnWindowFocus: true
    });
    useEffect(() => { visible !== null && refetch() }, [visible])

    // Populate form with existing data when editing
    useEffect(() => {
        if (initDataFetched && !isRefetching && initData) {
            setForm({
                name: initData.name || '',
                email: initData.email || '',
                mobile: initData.mobile || '',
                address: initData.address || {
                    area: '',
                    city: '',
                    state: '',
                    country: '',
                    pincode: ''
                },
                npi: initData.npi || '',
                taxId: initData.taxId || '',
                specialities: initData.specialities || {
                    primary: [],
                    secondary: []
                }
            });
        }
    }, [initDataFetched, isRefetching, initData]);

    // Reset form when modal closes
    useEffect(() => {
        if (visible === null) {
            setForm({
                name: '',
                email: '',
                mobile: '',
                address: {
                    area: '',
                    city: '',
                    state: '',
                    country: '',
                    pincode: ''
                },
                npi: '',
                taxId: '',
                specialities: {
                    primary: [],
                    secondary: []
                }
            });
            setErrors({});
        }
    }, [visible]);

    // Validation function (following ErrorHandler pattern)
    function validateForm(data: FormType) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const mobileRegex = /^\d{10}$/;
        let err: { [key: string]: string } = {};

        // Required field validation based on API
        if (!data.name.trim()) err.name = 'Organization name is required';
        if (!data.email.trim()) err.email = 'Email is required';
        else if (!emailRegex.test(data.email)) err.email = 'Email is invalid';
        if (!data.mobile.trim()) err.mobile = 'Mobile is required';
        else if (!mobileRegex.test(data.mobile.replace(/\D/g, ''))) err.mobile = 'Mobile number is invalid';
        if (!data.npi.trim()) err.npi = 'Organization NPI is required';
        if (!data.taxId.trim()) err.taxId = 'Organization Tax ID is required';

        // Address validation
        if (!data.address.area.trim()) err['address.area'] = 'Locality/Area is required';
        if (!data.address.city.trim()) err['address.city'] = 'City is required';
        if (!data.address.state.trim()) err['address.state'] = 'State is required';
        if (!data.address.country.trim()) err['address.country'] = 'Country is required';
        if (!data.address.pincode.trim()) err['address.pincode'] = 'Pincode is required';

        // Specialities validation
        if (data.specialities.primary.length === 0) err['specialities.primary'] = 'At least one primary speciality is required';

        setErrors(err);
        return Object.keys(err).length === 0;
    }

    // Submit handler (following standardized pattern)
    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault();

        const isValid = validateForm(form);
        if (!isValid) return;

        if (visible === "") create(form);
        else update({ id: visible as string, ...form });
    }

    // Create mutation
    const { mutate: create, isPending: pendingCreation } = useMutation({
        mutationFn: (data: FormType) => CreatePractice(data, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: (data) => {
            console.log(data)
            toast({
                title: "Practice Created",
                description: `${form.name} has been successfully created.`
            });
            setVisible(null);
        }
    });

    // Update mutation
    const { mutate: update, isPending: pendingUpdation } = useMutation({
        mutationFn: (data: FormType & { id: string }) => UpdatePractice(data, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: () => {
            toast({
                title: "Practice Updated",
                description: `${form.name} has been successfully updated.`
            });
            setVisible(null);
        }
    });

    const isEditMode = visible !== "";

    return (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">

            <div className="w-full max-w-[1000px] max-h-[90vh] overflow-y-auto">
                <div className="bg-background rounded-lg shadow-lg flex max-h-[90vh]">
                    {/* Left Sidebar */}
                    <div className="w-72 bg-muted/30 border-r p-6 flex flex-col flex-shrink-0">
                        <div className="mb-8">
                            <div className="text-xs font-medium text-muted-foreground mb-2">PRACTICE {isEditMode ? 'UPDATE' : 'REGISTRATION'}</div>
                            <div className="text-xs font-medium text-muted-foreground">IN PROGRESS</div>
                        </div>

                        <div className="mb-6">
                            <h3 className="font-medium mb-2">What's Next?</h3>
                            <p className="text-sm text-muted-foreground">{isEditMode ? 'Update' : ''} Organization Details</p>
                        </div>

                        <div className="space-y-4">
                            <h4 className="font-medium text-sm">{isEditMode ? 'Updating Practice Information' : 'What is an organization?'}</h4>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                {isEditMode
                                    ? 'You can update your practice information including contact details, address, and specialities. All changes will be saved and reflected immediately in the system.'
                                    : 'An organization in the healthcare system represents a practice, healthcare provider, or billing service that needs to exchange information with health plans for benefit requests, authorizations, and remittances. Each organization has unique identifiers and contact information for proper healthcare administration.'
                                }
                            </p>
                        </div>
                    </div>

                    {/* Main Form */}
                    <div className="flex-1 p-8 overflow-y-auto max-h-[90vh]">
                        <div className="max-w-4xl">
                            {/* Header */}
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h2 className="text-2xl font-bold mb-2">{isEditMode ? 'Edit' : 'Add'} Practice Information</h2>
                                    <p className="text-muted-foreground mb-1">{isEditMode ? 'Update your practice organization details.' : 'Tell us about your practice organization.'}</p>
                                    <p className="text-xs text-muted-foreground">* is a required field</p>
                                </div>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setVisible(null)}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Organization Name */}
                                <div className="space-y-2">
                                    <Label htmlFor="name">* Organization Name</Label>
                                    <Input
                                        id="name"
                                        placeholder="Enter organization name"
                                        value={form.name}
                                        onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                                        className={errors.name ? "border-destructive" : ""}
                                    />
                                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                                </div>

                                {/* Email and Mobile - Side by Side */}
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="email">* Email Address</Label>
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

                                    <div className="space-y-2">
                                        <Label htmlFor="mobile">* Mobile Number</Label>
                                        <Input
                                            id="mobile"
                                            placeholder="Enter mobile number"
                                            value={form.mobile}
                                            onChange={(e) => setForm(prev => ({ ...prev, mobile: e.target.value }))}
                                            className={errors.mobile ? "border-destructive" : ""}
                                        />
                                        {errors.mobile && <p className="text-sm text-destructive">{errors.mobile}</p>}
                                    </div>
                                </div>

                                {/* Address Section */}
                                <Card>
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-lg">Address Information</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="area">* Locality/Area</Label>
                                                <Input
                                                    id="area"
                                                    placeholder="Enter locality or area"
                                                    value={form.address.area}
                                                    onChange={(e) => setForm(prev => ({
                                                        ...prev,
                                                        address: { ...prev.address, area: e.target.value }
                                                    }))}
                                                    className={errors['address.area'] ? "border-destructive" : ""}
                                                />
                                                {errors['address.area'] && <p className="text-sm text-destructive">{errors['address.area']}</p>}
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="city">* City</Label>
                                                <Input
                                                    id="city"
                                                    placeholder="Enter city"
                                                    value={form.address.city}
                                                    onChange={(e) => setForm(prev => ({
                                                        ...prev,
                                                        address: { ...prev.address, city: e.target.value }
                                                    }))}
                                                    className={errors['address.city'] ? "border-destructive" : ""}
                                                />
                                                {errors['address.city'] && <p className="text-sm text-destructive">{errors['address.city']}</p>}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="state">* State</Label>
                                                <Input
                                                    id="state"
                                                    placeholder="Enter state"
                                                    value={form.address.state}
                                                    onChange={(e) => setForm(prev => ({
                                                        ...prev,
                                                        address: { ...prev.address, state: e.target.value }
                                                    }))}
                                                    className={errors['address.state'] ? "border-destructive" : ""}
                                                />
                                                {errors['address.state'] && <p className="text-sm text-destructive">{errors['address.state']}</p>}
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="country">* Country</Label>
                                                <Input
                                                    id="country"
                                                    placeholder="Enter country"
                                                    value={form.address.country}
                                                    onChange={(e) => setForm(prev => ({
                                                        ...prev,
                                                        address: { ...prev.address, country: e.target.value }
                                                    }))}
                                                    className={errors['address.country'] ? "border-destructive" : ""}
                                                />
                                                {errors['address.country'] && <p className="text-sm text-destructive">{errors['address.country']}</p>}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="pincode">* Pincode</Label>
                                            <Input
                                                id="pincode"
                                                placeholder="Enter pincode"
                                                value={form.address.pincode}
                                                onChange={(e) => setForm(prev => ({
                                                    ...prev,
                                                    address: { ...prev.address, pincode: e.target.value }
                                                }))}
                                                className={errors['address.pincode'] ? "border-destructive" : ""}
                                            />
                                            {errors['address.pincode'] && <p className="text-sm text-destructive">{errors['address.pincode']}</p>}
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Specialities Section */}
                                <Card>
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-lg">Specialities</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        {/* Primary Specialities */}
                                        <div className="space-y-3">
                                            <Label>* Primary Specialities</Label>
                                            <div className="space-y-3">
                                                <Select
                                                    onValueChange={(value) => {
                                                        if (!form.specialities.primary.includes(value)) {
                                                            setForm(prev => ({
                                                                ...prev,
                                                                specialities: {
                                                                    ...prev.specialities,
                                                                    primary: [...prev.specialities.primary, value]
                                                                }
                                                            }));
                                                        }
                                                    }}
                                                >
                                                    <SelectTrigger className={`${errors['specialities.primary'] ? "border-destructive" : "border-input"} bg-background hover:bg-accent hover:text-accent-foreground`}>
                                                        <SelectValue placeholder="Select primary speciality to add" />
                                                    </SelectTrigger>
                                                    <SelectContent className="z-50 bg-popover border border-border shadow-md">
                                                        <SelectItem value="family-medicine" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Family Medicine</SelectItem>
                                                        <SelectItem value="internal-medicine" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Internal Medicine</SelectItem>
                                                        <SelectItem value="cardiology" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Cardiology</SelectItem>
                                                        <SelectItem value="neurology" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Neurology</SelectItem>
                                                        <SelectItem value="orthopedics" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Orthopedics</SelectItem>
                                                        <SelectItem value="pediatrics" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Pediatrics</SelectItem>
                                                        <SelectItem value="dermatology" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Dermatology</SelectItem>
                                                        <SelectItem value="psychiatry" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Psychiatry</SelectItem>
                                                        <SelectItem value="radiology" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Radiology</SelectItem>
                                                        <SelectItem value="emergency-medicine" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Emergency Medicine</SelectItem>
                                                    </SelectContent>
                                                </Select>

                                                {form.specialities.primary.length > 0 && (
                                                    <div className="min-h-[2.5rem] p-3 border border-input rounded-md bg-background">
                                                        <div className="flex flex-wrap gap-2">
                                                            {form.specialities.primary.map((speciality) => (
                                                                <Badge key={speciality} variant="default" className="bg-primary text-primary-foreground hover:bg-primary/80 flex items-center gap-1 px-2 py-1">
                                                                    {speciality.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                                    <Button
                                                                        type="button"
                                                                        variant="ghost"
                                                                        size="sm"
                                                                        className="h-4 w-4 p-0 hover:bg-primary-foreground/20 ml-1"
                                                                        onClick={() => setForm(prev => ({
                                                                            ...prev,
                                                                            specialities: {
                                                                                ...prev.specialities,
                                                                                primary: prev.specialities.primary.filter(s => s !== speciality)
                                                                            }
                                                                        }))}
                                                                    >
                                                                        <X className="h-3 w-3" />
                                                                    </Button>
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            {errors['specialities.primary'] && <p className="text-sm text-destructive">{errors['specialities.primary']}</p>}
                                        </div>

                                        {/* Secondary Specialities */}
                                        <div className="space-y-3">
                                            <Label>Secondary Specialities (Optional)</Label>
                                            <div className="space-y-3">
                                                <Select
                                                    onValueChange={(value) => {
                                                        if (!form.specialities.secondary.includes(value)) {
                                                            setForm(prev => ({
                                                                ...prev,
                                                                specialities: {
                                                                    ...prev.specialities,
                                                                    secondary: [...prev.specialities.secondary, value]
                                                                }
                                                            }));
                                                        }
                                                    }}
                                                >
                                                    <SelectTrigger className="border-input bg-background hover:bg-accent hover:text-accent-foreground">
                                                        <SelectValue placeholder="Select secondary speciality to add" />
                                                    </SelectTrigger>
                                                    <SelectContent className="z-50 bg-popover border border-border shadow-md">
                                                        <SelectItem value="family-medicine" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Family Medicine</SelectItem>
                                                        <SelectItem value="internal-medicine" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Internal Medicine</SelectItem>
                                                        <SelectItem value="cardiology" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Cardiology</SelectItem>
                                                        <SelectItem value="neurology" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Neurology</SelectItem>
                                                        <SelectItem value="orthopedics" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Orthopedics</SelectItem>
                                                        <SelectItem value="pediatrics" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Pediatrics</SelectItem>
                                                        <SelectItem value="dermatology" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Dermatology</SelectItem>
                                                        <SelectItem value="psychiatry" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Psychiatry</SelectItem>
                                                        <SelectItem value="radiology" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Radiology</SelectItem>
                                                        <SelectItem value="emergency-medicine" className="hover:bg-accent hover:text-accent-foreground cursor-pointer">Emergency Medicine</SelectItem>
                                                    </SelectContent>
                                                </Select>

                                                {form.specialities.secondary.length > 0 && (
                                                    <div className="min-h-[2.5rem] p-3 border border-input rounded-md bg-background">
                                                        <div className="flex flex-wrap gap-2">
                                                            {form.specialities.secondary.map((speciality) => (
                                                                <Badge key={speciality} variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-secondary/80 flex items-center gap-1 px-2 py-1">
                                                                    {speciality.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                                    <Button
                                                                        type="button"
                                                                        variant="ghost"
                                                                        size="sm"
                                                                        className="h-4 w-4 p-0 hover:bg-secondary-foreground/20 ml-1"
                                                                        onClick={() => setForm(prev => ({
                                                                            ...prev,
                                                                            specialities: {
                                                                                ...prev.specialities,
                                                                                secondary: prev.specialities.secondary.filter(s => s !== speciality)
                                                                            }
                                                                        }))}
                                                                    >
                                                                        <X className="h-3 w-3" />
                                                                    </Button>
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Organization Identifiers */}
                                <Card>
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-lg">Organization Identifiers</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label htmlFor="npi">* Organization NPI</Label>
                                                <Input
                                                    id="npi"
                                                    placeholder="Enter organization NPI"
                                                    value={form.npi}
                                                    onChange={(e) => setForm(prev => ({ ...prev, npi: e.target.value }))}
                                                    className={errors.npi ? "border-destructive" : ""}
                                                />
                                                {errors.npi && <p className="text-sm text-destructive">{errors.npi}</p>}
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="taxId">* Organization Tax ID</Label>
                                                <Input
                                                    id="taxId"
                                                    placeholder="Enter organization tax ID"
                                                    value={form.taxId}
                                                    onChange={(e) => setForm(prev => ({ ...prev, taxId: e.target.value }))}
                                                    className={errors.taxId ? "border-destructive" : ""}
                                                />
                                                {errors.taxId && <p className="text-sm text-destructive">{errors.taxId}</p>}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Action Buttons */}
                                <div className="flex justify-end gap-4 pt-6 border-t">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setVisible(null)}
                                        disabled={initDataFetching || isRefetching || pendingUpdation}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={initDataFetching || isRefetching || pendingUpdation}
                                        className="min-w-[140px]"
                                    >
                                        {initDataFetching || isRefetching || pendingUpdation ? (isEditMode ? "Updating..." : "Creating...") : (isEditMode ? "Update Practice" : "Create Practice")}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};