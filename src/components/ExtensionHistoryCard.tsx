import type { ExtensionHistory } from '@/types';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, ArrowRight, User } from 'lucide-react';

interface ExtensionHistoryCardProps {
    extension: ExtensionHistory;
}

export function ExtensionHistoryCard({ extension }: ExtensionHistoryCardProps) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <Card className="border-l-4 border-l-primary">
            <CardContent className="pt-4">
                {/* Timeline */}
                <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap -2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{formatDate(extension.previousEndDate)}</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span className="font-medium text-primary">{formatDate(extension.newEndDate)}</span>
                    </div>
                    <Badge variant="secondary" className="ml-auto">
                        +{extension.extensionDays} days
                    </Badge>
                </div>

                {/* Reason */}
                <div className="mb-3">
                    <p className="text-sm text-muted-foreground mb-1">Reason:</p>
                    <p className="text-sm">{extension.reason}</p>
                </div>

                {/* Metadata */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>
                            Requested by {extension.requestedBy?.name || 'HR'}
                        </span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDateTime(extension.createdAt)}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
