import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X, Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/reducers';
import { ChangeUserPassword } from '@/lib/ActualQueryProvider';

interface ChangePasswordDialogProps {
    visible: string | null;
    setVisible: (value: string | null) => void;
}

type FormType = { password: string, newPassword: string, confirmPassword: string }

export default function ChangePasswordDialog({ visible, setVisible }: ChangePasswordDialogProps) {
    const { toast } = useToast();
    const { token } = useSelector((state: RootState) => ({ token: state.token }));
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [form, setForm] = useState<FormType>({
        password: '',
        newPassword: '',
        confirmPassword: ''
    });

    // Password visibility states
    const [showPassword, setShowPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Reset form when modal closes
    useEffect(() => {
        if (visible === null) {
            setForm({
                password: '',
                newPassword: '',
                confirmPassword: ''
            });
            setErrors({});
            setShowPassword(false);
            setShowNewPassword(false);
            setShowConfirmPassword(false);
        }
    }, [visible]);

    // Validation function
    function validateForm(data: FormType) {
        let err: { [key: string]: string } = {};

        if (!data.password.trim()) err.password = "Current password is required";
        if (!data.newPassword.trim()) err.newPassword = "New password is required";
        if (!data.confirmPassword.trim()) err.confirmPassword = "Please confirm your new password";

        if (data.newPassword && data.newPassword.length < 8) {
            err.newPassword = "Password must be at least 8 characters";
        }

        if (data.newPassword && data.confirmPassword && data.newPassword !== data.confirmPassword) {
            err.confirmPassword = "Passwords do not match";
        }

        setErrors(err);
        return Object.keys(err).length === 0;
    }

    // Submit handler
    function handleSubmit(event: React.FormEvent) {
        event.preventDefault();

        const isValid = validateForm(form);
        if (!isValid) return;

        changePassword();
    }

    // Change password mutation
    const { mutate: changePassword, isPending: pendingPasswordChange } = useMutation({
        mutationFn: () => ChangeUserPassword(form, token),
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: () => {
            toast({
                title: "Password Changed",
                description: "Your password has been changed successfully."
            });
            setForm({ password: '', newPassword: '', confirmPassword: '' });
            setVisible(null);
        }
    });

    return createPortal(
        <div className="fixed inset-0 z-[99] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md max-h-[90vh] flex flex-col bg-background rounded-lg shadow-lg">

                {/* Header - Fixed */}
                <div className="flex justify-between items-center p-6 border-b flex-shrink-0">
                    <h2 className="text-xl font-semibold">Change Password</h2>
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
                                <Label htmlFor="currentPassword">Current Password *</Label>
                                <div className="relative">
                                    <Input
                                        id="currentPassword"
                                        type={showPassword ? 'text' : 'password'}
                                        value={form.password}
                                        onChange={(e) => setForm(prev => ({ ...prev, password: e.target.value }))}
                                        placeholder="Enter your current password"
                                        className={`pr-10 ${errors.password ? "border-destructive" : ""}`}
                                        disabled={pendingPasswordChange}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                                        ) : (
                                            <Eye className="h-4 w-4 text-muted-foreground" />
                                        )}
                                    </Button>
                                </div>
                                {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="newPassword">New Password *</Label>
                                <div className="relative">
                                    <Input
                                        id="newPassword"
                                        type={showNewPassword ? 'text' : 'password'}
                                        value={form.newPassword}
                                        onChange={(e) => setForm(prev => ({ ...prev, newPassword: e.target.value }))}
                                        placeholder="Enter your new password"
                                        className={`pr-10 ${errors.newPassword ? "border-destructive" : ""}`}
                                        disabled={pendingPasswordChange}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                    >
                                        {showNewPassword ? (
                                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                                        ) : (
                                            <Eye className="h-4 w-4 text-muted-foreground" />
                                        )}
                                    </Button>
                                </div>
                                {errors.newPassword && <p className="text-sm text-destructive">{errors.newPassword}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Confirm New Password *</Label>
                                <div className="relative">
                                    <Input
                                        id="confirmPassword"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        value={form.confirmPassword}
                                        onChange={(e) => setForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                                        placeholder="Confirm your new password"
                                        className={`pr-10 ${errors.confirmPassword ? "border-destructive" : ""}`}
                                        disabled={pendingPasswordChange}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                                        ) : (
                                            <Eye className="h-4 w-4 text-muted-foreground" />
                                        )}
                                    </Button>
                                </div>
                                {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword}</p>}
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
                            disabled={pendingPasswordChange}
                        >
                            {pendingPasswordChange ? 'Updating...' : 'Update Password'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
}