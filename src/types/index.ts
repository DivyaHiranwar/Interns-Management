// User roles
export type UserRole = 'INTERN' | 'HR' | 'MANAGER' | 'FINANCE' | 'ADMIN';

// User status
export type UserStatus = 'ACTIVE' | 'COMPLETED' | 'TERMINATED';

// Request category
export type RequestCategory = 'LEAVE' | 'DOCUMENT' | 'STIPEND' | 'OTHER';

// Request status
export type RequestStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

// Request priority
export type RequestPriority = 'LOW' | 'MEDIUM' | 'HIGH';

// Action item status
export type ActionItemStatus = 'PENDING' | 'COMPLETED';

// Payroll status
export type PayrollStatus = 'PENDING' | 'PROCESSED' | 'PAID' | 'FAILED';

// User interface
export interface User {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    phone?: string;
    department?: string;
    joinDate: string;
    endDate?: string;
    currentStipend?: number;
    status: UserStatus;
    mentorId?: string;
    mentor?: User;
    createdAt: string;
    updatedAt: string;
}

// Request interface
export interface Request {
    id: string;
    title: string;
    description?: string;
    category: RequestCategory;
    status: RequestStatus;
    priority: RequestPriority;
    createdById: string;
    createdBy?: User;
    assignedToId?: string;
    assignedTo?: User;
    comments?: Comment[];
    createdAt: string;
    updatedAt: string;
    resolvedAt?: string;
}

// Comment interface
export interface Comment {
    id: string;
    content: string;
    requestId: string;
    authorId: string;
    author?: User;
    createdAt: string;
}

// Discussion interface
export interface Discussion {
    id: string;
    topic: string;
    summary?: string;
    internId: string;
    intern?: User;
    conductedById: string;
    conductedBy?: User;
    discussionDate: string;
    followUpId?: string;
    actionItems?: ActionItem[];
    createdAt: string;
}

// Action item interface
export interface ActionItem {
    id: string;
    description: string;
    discussionId: string;
    assignedToId?: string;
    assignedTo?: User;
    dueDate?: string;
    status: ActionItemStatus;
    completedAt?: string;
}

// Stipend history interface
export interface StipendHistory {
    id: string;
    userId: string;
    user?: User;
    previousAmount: number;
    newAmount: number;
    reason: string;
    approvedById: string;
    approvedBy?: User;
    effectiveDate: string;
    createdAt: string;
}

// Payroll interface
export interface Payroll {
    id: string;
    userId: string;
    user?: User;
    month: number;
    year: number;
    amount: number;
    status: PayrollStatus;
    remarks?: string;
    processedDate?: string;
    createdAt: string;
}

// Auth context
export interface AuthUser {
    id: string;
    email: string;
    name: string;
    role: UserRole;
}

// Dashboard stats
export interface DashboardStats {
    activeInterns: number;
    openRequests: number;
    pendingActions: number;
    pendingPayroll: number;
}

// Attendance types
export type WorkLocationType = 'OFFICE' | 'HOME' | 'LEAVE';

// Attendance record interface
export interface AttendanceRecord {
    id: string;
    userId: string;
    user?: User;
    date: string; // ISO date format (YYYY-MM-DD)
    locationType: WorkLocationType;
    notes?: string;
    createdAt: string;
    updatedAt: string;
}

// Monthly attendance statistics
export interface MonthlyAttendanceStats {
    month: number; // 1-12
    year: number;
    officeDays: number;
    homeDays: number;
    leaveDays: number;
    totalWorkingDays: number;
}

// Extension history interface
export interface ExtensionHistory {
    id: string;
    userId: string;
    user?: User;
    previousEndDate: string; // ISO date format (YYYY-MM-DD)
    newEndDate: string; // ISO date format (YYYY-MM-DD)
    extensionDays: number; // Calculated field for display
    reason: string;
    requestedById: string;
    requestedBy?: User;
    createdAt: string;
}

// Intern expiry status type
export type InternExpiryStatus = 'EXPIRED' | 'EXPIRING_SOON' | 'ACTIVE';

// Account status for account management
export type AccountStatus = 'ACTIVE' | 'SUSPENDED';

// Account interface for account management (simplified user for auth/account purposes)
export interface Account {
    id: string;
    email: string;
    name: string;
    password: string; // In production, this would be hashed and not stored client-side
    role: UserRole;
    status: AccountStatus;
    department?: string;
    phone?: string;
    createdAt: string;
    updatedAt: string;
}
