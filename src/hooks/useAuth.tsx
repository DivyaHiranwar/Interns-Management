import { useState, useEffect, createContext, useContext, type ReactNode } from 'react';
import type { AuthUser, UserRole } from '@/types';

interface AuthContextType {
    user: AuthUser | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for frontend development (will be replaced with API calls)
const MOCK_USERS: (AuthUser & { password: string })[] = [
    { id: '1', email: 'intern@company.com', password: 'intern123', name: 'John Intern', role: 'INTERN' },
    { id: '2', email: 'hr@company.com', password: 'hr123', name: 'Sarah HR', role: 'HR' },
    { id: '3', email: 'manager@company.com', password: 'manager123', name: 'Mike Manager', role: 'MANAGER' },
    { id: '4', email: 'finance@company.com', password: 'finance123', name: 'Fiona Finance', role: 'FINANCE' },
    { id: '5', email: 'admin@company.com', password: 'admin123', name: 'Adam Admin', role: 'ADMIN' },
];

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for stored user on mount
        const storedUser = localStorage.getItem('intern-portal-user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500));

        const foundUser = MOCK_USERS.find(u => u.email === email && u.password === password);
        if (foundUser) {
            const authUser: AuthUser = {
                id: foundUser.id,
                email: foundUser.email,
                name: foundUser.name,
                role: foundUser.role,
            };
            setUser(authUser);
            localStorage.setItem('intern-portal-user', JSON.stringify(authUser));
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('intern-portal-user');
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

// Helper function to check if user has permission
export function hasPermission(role: UserRole, requiredRoles: UserRole[]): boolean {
    return requiredRoles.includes(role);
}
