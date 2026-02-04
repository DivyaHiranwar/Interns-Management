import type { WorkLocationType } from '../types';

interface AttendanceBadgeProps {
    locationType: WorkLocationType;
    size?: 'sm' | 'md' | 'lg';
}

export function AttendanceBadge({ locationType, size = 'md' }: AttendanceBadgeProps) {
    const sizeClasses = {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-3 py-1 text-sm',
        lg: 'px-4 py-2 text-base',
    };

    const colors = {
        OFFICE: 'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700',
        HOME: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700',
        LEAVE: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700',
        HOLIDAY: 'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700',
    };

    const labels = {
        OFFICE: '🏢 Office',
        HOME: '🏠 Home',
        LEAVE: '🌴 Leave',
        HOLIDAY: '🎉 Holiday',
    };

    return (
        <span
            className={`inline-flex items-center rounded-full border font-medium ${colors[locationType]} ${sizeClasses[size]}`}
        >
            {labels[locationType]}
        </span>
    );
}
