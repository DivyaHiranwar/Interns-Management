import { getDaysUntilEnd, getInternExpiryStatus } from '@/lib/mockData';
import { Badge } from './ui/badge';
import { AlertTriangle, Clock } from 'lucide-react';

interface ExpiringInternBadgeProps {
    endDate: string | undefined;
    size?: 'sm' | 'md' | 'lg';
    showDays?: boolean;
}

export function ExpiringInternBadge({ endDate, size = 'md', showDays = true }: ExpiringInternBadgeProps) {
    if (!endDate) return null;

    const daysRemaining = getDaysUntilEnd(endDate);
    const status = getInternExpiryStatus(endDate);

    // Don't show badge if intern is active and not expiring soon
    if (status === 'ACTIVE' && daysRemaining > 20) return null;

    const sizeClasses = {
        sm: 'text-xs px-2 py-0.5',
        md: 'text-sm px-2.5 py-1',
        lg: 'text-base px-3 py-1.5',
    };

    const getVariantAndText = () => {
        if (status === 'EXPIRED') {
            return {
                variant: 'destructive' as const,
                text: 'Expired',
                icon: AlertTriangle,
            };
        }

        if (daysRemaining === 0) {
            return {
                variant: 'destructive' as const,
                text: 'Ends Today',
                icon: AlertTriangle,
            };
        }

        if (daysRemaining <= 7) {
            return {
                variant: 'destructive' as const,
                text: showDays ? `${daysRemaining} days left` : 'Critical',
                icon: AlertTriangle,
            };
        }

        // 8-20 days
        return {
            variant: 'secondary' as const,
            text: showDays ? `${daysRemaining} days left` : 'Expiring Soon',
            icon: Clock,
        };
    };

    const { variant, text, icon: Icon } = getVariantAndText();

    return (
        <Badge variant={variant} className={`flex items-center gap-1 ${sizeClasses[size]}`}>
            <Icon className="h-3 w-3" />
            {text}
        </Badge>
    );
}
