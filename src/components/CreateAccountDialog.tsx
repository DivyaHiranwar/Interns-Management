import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Eye, EyeOff, Copy, Check, Shuffle } from 'lucide-react';
import { createAccount, isEmailTaken } from '@/lib/mockData';
import type { UserRole, AccountStatus } from '@/types';

interface CreateAccountDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess?: () => void;
    // If restrictToIntern is true, only INTERN role is available (for HR use)
    restrictToIntern?: boolean;
}

// Available roles for account creation (excluding ADMIN)
type CreatableRole = 'INTERN' | 'HR' | 'MANAGER' | 'FINANCE';

const roleOptions: { value: CreatableRole; label: string }[] = [
    { value: 'INTERN', label: 'Intern' },
    { value: 'HR', label: 'HR' },
    { value: 'MANAGER', label: 'Manager' },
    { value: 'FINANCE', label: 'Finance' },
];

// Generate a random password
function generatePassword(length: number = 12): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%';
    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

export function CreateAccountDialog({
    open,
    onOpenChange,
    onSuccess,
    restrictToIntern = false,
}: CreateAccountDialogProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<CreatableRole>(restrictToIntern ? 'INTERN' : 'INTERN');
    const [showPassword, setShowPassword] = useState(true);
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [createdAccount, setCreatedAccount] = useState<{
        email: string;
        password: string;
    } | null>(null);

    const resetForm = () => {
        setName('');
        setEmail('');
        setPassword('');
        setRole(restrictToIntern ? 'INTERN' : 'INTERN');
        setShowPassword(true);
        setCopied(false);
        setError(null);
        setCreatedAccount(null);
    };

    const handleClose = (isOpen: boolean) => {
        if (!isOpen) {
            resetForm();
        }
        onOpenChange(isOpen);
    };

    const handleGeneratePassword = () => {
        const newPassword = generatePassword();
        setPassword(newPassword);
        setShowPassword(true);
    };

    const handleCopyCredentials = () => {
        if (createdAccount) {
            const text = `Email: ${createdAccount.email}\nPassword: ${createdAccount.password}`;
            navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        // Validation
        if (!name.trim()) {
            setError('Name is required');
            return;
        }
        if (!email.trim()) {
            setError('Email is required');
            return;
        }
        if (!email.includes('@')) {
            setError('Please enter a valid email address');
            return;
        }
        if (!password.trim()) {
            setError('Password is required');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        if (isEmailTaken(email)) {
            setError('An account with this email already exists');
            return;
        }

        // Create account
        const accountRole: UserRole = role;
        const status: AccountStatus = 'ACTIVE';

        createAccount({
            email: email.trim(),
            name: name.trim(),
            password: password,
            role: accountRole,
            status: status,
        });

        // Show success with credentials
        setCreatedAccount({
            email: email.trim(),
            password: password,
        });
    };

    const handleDone = () => {
        onSuccess?.();
        handleClose(false);
    };

    // If account was created, show success view
    if (createdAccount) {
        return (
            <Dialog open={open} onOpenChange={handleClose}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Check className="h-5 w-5 text-green-500" />
                            Account Created Successfully
                        </DialogTitle>
                        <DialogDescription>
                            Please share these credentials with the user. They can change their password after logging in.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="rounded-lg border bg-muted/50 p-4 space-y-3">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Email</p>
                                    <p className="font-medium">{createdAccount.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Password</p>
                                    <p className="font-mono font-medium">{createdAccount.password}</p>
                                </div>
                            </div>
                        </div>
                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={handleCopyCredentials}
                        >
                            {copied ? (
                                <>
                                    <Check className="mr-2 h-4 w-4" />
                                    Copied!
                                </>
                            ) : (
                                <>
                                    <Copy className="mr-2 h-4 w-4" />
                                    Copy Credentials
                                </>
                            )}
                        </Button>
                    </div>
                    <DialogFooter>
                        <Button onClick={handleDone}>Done</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Create New Account</DialogTitle>
                    <DialogDescription>
                        Create a new user account. The user will use these credentials to log in.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="space-y-4 py-4">
                        {error && (
                            <div className="rounded-md bg-destructive/15 px-3 py-2 text-sm text-destructive">
                                {error}
                            </div>
                        )}

                        {/* Name */}
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name <span className="text-destructive">*</span></Label>
                            <Input
                                id="name"
                                placeholder="Enter full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email <span className="text-destructive">*</span></Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="Enter email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        {/* Role */}
                        <div className="space-y-2">
                            <Label htmlFor="role">Role <span className="text-destructive">*</span></Label>
                            {restrictToIntern ? (
                                <div className="flex items-center h-10 px-3 border rounded-md bg-muted">
                                    <Badge>Intern</Badge>
                                </div>
                            ) : (
                                <Select
                                    value={role}
                                    onValueChange={(value) => setRole(value as CreatableRole)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {roleOptions.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">Password <span className="text-destructive">*</span></Label>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="h-auto p-0 text-xs text-primary hover:text-primary/80"
                                    onClick={handleGeneratePassword}
                                >
                                    <Shuffle className="mr-1 h-3 w-3" />
                                    Generate
                                </Button>
                            </div>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="pr-10"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Minimum 6 characters
                            </p>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => handleClose(false)}>
                            Cancel
                        </Button>
                        <Button type="submit">Create Account</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
