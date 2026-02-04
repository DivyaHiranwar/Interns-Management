import type { MonthlyAttendanceStats } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface AttendanceStatsProps {
    stats: MonthlyAttendanceStats;
}

export function AttendanceStats({ stats }: AttendanceStatsProps) {
    const { officeDays, homeDays, leaveDays, holidayDays, totalWorkingDays } = stats;

    const getPercentage = (count: number) => {
        if (totalWorkingDays === 0) return 0;
        return Math.round((count / totalWorkingDays) * 100);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">
                    Monthly Statistics - {new Date(stats.year, stats.month - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Office Days */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">🏢 Office</span>
                        <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                            {officeDays} days ({getPercentage(officeDays)}%)
                        </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                        <div
                            className="bg-green-500 dark:bg-green-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${getPercentage(officeDays)}%` }}
                        />
                    </div>
                </div>

                {/* Home Days */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">🏠 Work From Home</span>
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                            {homeDays} days ({getPercentage(homeDays)}%)
                        </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                        <div
                            className="bg-blue-500 dark:bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${getPercentage(homeDays)}%` }}
                        />
                    </div>
                </div>

                {/* Leave Days */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">🌴 Leave</span>
                        <span className="text-sm font-semibold text-red-600 dark:text-red-400">
                            {leaveDays} days ({getPercentage(leaveDays)}%)
                        </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                        <div
                            className="bg-red-500 dark:bg-red-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${getPercentage(leaveDays)}%` }}
                        />
                    </div>
                </div>

                {/* Holiday Days */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">🎉 Holidays</span>
                        <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                            {holidayDays} days ({getPercentage(holidayDays)}%)
                        </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                        <div
                            className="bg-purple-500 dark:bg-purple-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${getPercentage(holidayDays)}%` }}
                        />
                    </div>
                </div>

                {/* Total */}
                <div className="pt-4 border-t">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold">Total Working Days (excl. weekends)</span>
                        <span className="text-lg font-bold">{totalWorkingDays}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
