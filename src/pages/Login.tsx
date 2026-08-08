import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/reducers';
import { actions } from '@/store/actions';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Login } from '@/lib/ActualQueryProvider';
import loginBg from '@/assets/login-background.png';
import abstraktLogo from '@/assets/abstrakt-logo.png';

type FormType = { email: string, password: string };

export default function LoginPage() {
    const navigate = useNavigate();
    const { token } = useSelector((e: RootState) => ({ token: e.token, user: e.user }));
    const dispatch = useDispatch();
    const { login } = actions;
    const { toast } = useToast();
    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState<FormType>({
        email: '',
        password: ''
    })
    const [formError, setFormError] = useState<{ [key: string]: string }>({});

    async function ErrorHandler(data: FormType) {
        const err: { [key: string]: string } = {};
        Object.entries(data).forEach((item) => {
            if (item[1] === "") err[item[0]] = `${item[0]} cannot be empty`;
        })
        setFormError(err);
        if (Object.keys(err).length === 0) return false
        return true
    }

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        const isValidated = await ErrorHandler(form)
        if (isValidated) return null;
        mutate(form)
    };

    const { mutate, isPending } = useMutation({
        mutationKey: ['Login'],
        mutationFn: (data: FormType) => Login(data),
        onError: (error: any) => {
            toast({
                title: "Login Failed",
                description: error?.response?.data?.message || error.message,
                variant: "destructive"
            });
        },
        onSuccess: (data) => {
            dispatch(login(data.token, data.user))
            navigate('/admins')
            toast({
                title: "Login Successful",
                variant: "default"
            });
        }
    })

    useEffect(() => { token !== "" && navigate('/admins') }, [])

    return (
        <div
            className="min-h-screen w-full flex items-center justify-start px-0 py-4 bg-cover bg-no-repeat relative font-login"
            style={{
                backgroundImage: `url(${loginBg})`,
                backgroundPosition: 'right center'
            }}
        >
            {/* Overlay for better readability */}
            <div className="fixed inset-0 bg-black/60 z-0 pointer-events-none" />

            <div className="w-full max-w-lg relative z-10 ml-8 md:ml-16 lg:ml-24">
                <Card className="border border-border rounded-lg shadow-lg">
                    <CardContent className="p-8 space-y-6">
                        {/* Logo */}
                        <div className="text-center">
                            <div className="flex items-center justify-center mb-6">
                                <img
                                    src={abstraktLogo}
                                    alt="Abstrakt Health Logo"
                                    className="h-12 w-auto"
                                />
                            </div>

                            {/* Heading */}
                            <h1 className="font-login font-extrabold text-2xl text-foreground mb-2">
                                Welcome to VerifyX
                            </h1>

                            {/* Description */}
                            <p className="text-muted-foreground text-sm">
                                Expert Built. AI Enhanced. Verification, Perfected.
                            </p>
                        </div>

                        {/* Login Form */}
                        <form onSubmit={handleLogin} className="space-y-4">
                            {/* Email Field */}
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-medium">
                                    Email Address
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    className="w-full"
                                    required
                                />
                                {formError?.email && <div className="capitalize text-left text-destructive text-sm">{formError?.email}</div>}
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-sm font-medium">
                                    Password
                                </Label>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={form.password}
                                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                                        className="w-full pr-10"
                                        required
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                                        ) : (
                                            <Eye className="h-4 w-4 text-muted-foreground" />
                                        )}
                                    </Button>
                                </div>
                                {formError?.password && <div className="capitalize text-left text-destructive text-sm">{formError?.password}</div>}
                            </div>

                        </form>

                        {/* Login Button */}
                        <div className="space-y-4">
                            <Button
                                onClick={handleLogin}
                                size="lg"
                                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-lg transition-all duration-200"
                                disabled={isPending}
                            >
                                {isPending ? 'Signing In...' : 'Login'}
                            </Button>

                            {/* Footer Text */}
                            <div className="text-xs text-muted-foreground text-center">
                                By logging in, you agree to our{' '}
                                <Button variant="link" className="text-xs p-0 h-auto underline">
                                    Terms of Service
                                </Button>{' '}
                                and{' '}
                                <Button variant="link" className="text-xs p-0 h-auto underline">
                                    Privacy Policy
                                </Button>
                                .
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}


// TANKSTACK QUERY

// GET
// useQuery



// POST
// PUT
// PATCH
// DELETE
// useMutation