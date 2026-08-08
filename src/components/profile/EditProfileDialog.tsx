import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQuery} from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/reducers';
import { GetUserProfile, UpdateUserProfile } from '@/lib/ActualQueryProvider';

interface EditProfileDialogProps {
    visible: string | null;
    setVisible: (value: string | null) => void;
}
type FormType = { name: string, email: string, mobile: string, location: string }

export default function EditProfileDialog({ visible, setVisible }: EditProfileDialogProps) {
    const { toast } = useToast();

    const { token } = useSelector((state: RootState) => ({ token: state.token }));
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [form, setForm] = useState<FormType>({
        name: '',
        email: '',
        mobile: '',
        location: ''
    });

    // Conditional fetch for profile data
    const { data: profileData, isSuccess: profileFetched, isLoading: profileFetching } = useQuery({
        queryKey: ['User-Profile', visible],
        queryFn: () => GetUserProfile(token),
        enabled: token !== "" && visible !== null
    });

    // Reset form when modal closes
    useEffect(() => {
        if (visible === null) {
            setForm({ name: '', email: '', mobile: '', location: '' });
            setErrors({});
        }
    }, [visible]);

    // Initialize form data when profile loads
    useEffect(() => {
        if (profileFetched && profileData) {
            setForm({
                name: profileData.name,
                email: profileData.email,
                mobile: profileData.mobile,
                location: profileData.location
            });
        }
    }, [profileFetched, profileData]);

    // Validation function
    function validateForm(data: FormType) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const mobileRegex = /^\d{10}$/;
        let err: { [key: string]: string } = {};

        if (!data.name.trim()) err.name = "Name cannot be empty";
        if (!data.email.trim()) err.email = "Email cannot be empty";
        else if (!emailRegex.test(data.email)) err.email = "Email is invalid";
        if (!data.mobile.trim()) err.mobile = "Mobile number cannot be empty";
        else if (!mobileRegex.test(data.mobile.replace(/\D/g, ''))) err.mobile = "Mobile number is invalid";
        if (!data.location.trim()) err.location = "Location cannot be empty";

        setErrors(err);
        return Object.keys(err).length === 0;
    }

    // Submit handler
    function handleSubmit(event: React.FormEvent) {
        event.preventDefault();

        const isValid = validateForm(form);
        if (!isValid) return;

        updateMutation();
    }

    // Update mutation
    const { mutate: updateMutation, isPending: pendingUpdate } = useMutation({
        mutationFn: () => UpdateUserProfile(form, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: () => {
            toast({
                title: "Profile Updated",
                description: "Your profile has been updated successfully."
            });
            setVisible(null);
        }
    });

    return createPortal(
        <div className="fixed inset-0 z-[99] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md max-h-[90vh] flex flex-col bg-background rounded-lg shadow-lg">

                {/* Header - Fixed */}
                <div className="flex justify-between items-center p-6 border-b flex-shrink-0">
                    <h2 className="text-xl font-semibold">Edit Profile</h2>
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
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name *</Label>
                                <Input
                                    id="name"
                                    value={form.name}
                                    onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                                    placeholder="Your full name"
                                    disabled={pendingUpdate}
                                    className={errors.name ? "border-destructive" : ""}
                                />
                                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email *</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                                    placeholder="your.email@example.com"
                                    disabled={true}
                                    className={errors.email ? "border-destructive" : ""}
                                />
                                <p className="text-xs text-muted-foreground">Email cannot be changed</p>
                                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="mobile">Mobile Number *</Label>
                                <Input
                                    id="mobile"
                                    value={form.mobile}
                                    onChange={(e) => setForm(prev => ({ ...prev, mobile: e.target.value }))}
                                    placeholder="Your mobile number"
                                    disabled={pendingUpdate}
                                    className={errors.mobile ? "border-destructive" : ""}
                                />
                                {errors.mobile && <p className="text-sm text-destructive">{errors.mobile}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="location">Location *</Label>
                                <Input
                                    id="location"
                                    value={form.location}
                                    onChange={(e) => setForm(prev => ({ ...prev, location: e.target.value }))}
                                    placeholder="Your location"
                                    disabled={pendingUpdate}
                                    className={errors.location ? "border-destructive" : ""}
                                />
                                {errors.location && <p className="text-sm text-destructive">{errors.location}</p>}
                            </div>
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
                            disabled={pendingUpdate}
                        >
                            {pendingUpdate ? 'Updating...' : 'Update Profile'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
}