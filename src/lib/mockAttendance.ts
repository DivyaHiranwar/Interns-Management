import type { AttendanceRecord } from '../types';

// Generate attendance records for the past 3 months
const generateAttendanceData = (): AttendanceRecord[] => {
    const records: AttendanceRecord[] = [];
    const today = new Date();
    const interns = [
        '1', // Rahul Kumar
        '2', // Priya Sharma
        '3', // Amit Patel
        '8', // Neha Singh
        '9', // Vikram Mehta
    ];

    // Generate data for the past 90 days
    for (let daysAgo = 90; daysAgo >= 0; daysAgo--) {
        const date = new Date(today);
        date.setDate(date.getDate() - daysAgo);

        // Skip weekends
        if (date.getDay() === 0 || date.getDay() === 6) continue;

        interns.forEach((userId) => {
            // Random pattern: 60% office, 30% home, 10% leave
            const random = Math.random();
            let locationType: 'OFFICE' | 'HOME' | 'LEAVE';

            if (random < 0.6) {
                locationType = 'OFFICE';
            } else if (random < 0.9) {
                locationType = 'HOME';
            } else {
                locationType = 'LEAVE';
            }

            const dateStr = date.toISOString().split('T')[0];

            records.push({
                id: `att-${userId}-${dateStr}`,
                userId,
                date: dateStr,
                locationType,
                notes: locationType === 'LEAVE' ? 'Personal work' : undefined,
                createdAt: dateStr,
                updatedAt: dateStr,
            });
        });
    }

    return records;
};

export const mockAttendance = generateAttendanceData();

// Helper function to get attendance for a specific user and date range
export const getAttendanceByUserAndDateRange = (
    userId: string,
    startDate: string,
    endDate: string
): AttendanceRecord[] => {
    return mockAttendance.filter(
        (record) =>
            record.userId === userId &&
            record.date >= startDate &&
            record.date <= endDate
    );
};

// Helper function to get attendance for a specific date
export const getAttendanceByDate = (date: string): AttendanceRecord[] => {
    return mockAttendance.filter((record) => record.date === date);
};

// Helper function to calculate monthly stats
export const calculateMonthlyStats = (
    userId: string,
    month: number,
    year: number
) => {
    const records = mockAttendance.filter((record) => {
        const recordDate = new Date(record.date);
        return (
            record.userId === userId &&
            recordDate.getMonth() + 1 === month &&
            recordDate.getFullYear() === year
        );
    });

    const officeDays = records.filter((r) => r.locationType === 'OFFICE').length;
    const homeDays = records.filter((r) => r.locationType === 'HOME').length;
    const leaveDays = records.filter((r) => r.locationType === 'LEAVE').length;

    return {
        month,
        year,
        officeDays,
        homeDays,
        leaveDays,
        totalWorkingDays: records.length,
    };
};
