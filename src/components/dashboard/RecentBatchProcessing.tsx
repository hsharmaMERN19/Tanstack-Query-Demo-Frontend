import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { CheckCircle, AlertCircle, Download, Clock, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RecentBatchProcessing = () => {
  const navigate = useNavigate();
  const batchJobs = [
    {
      id: 1,
      filename: 'patient_eligibility_jan_2024.csv',
      recordsProcessed: 47,
      totalRecords: 89,
      status: 'processing',
      progress: 53,
      startTime: '2:45 PM',
      eta: '3:12 PM'
    },
    {
      id: 2,
      filename: 'insurance_verification_batch.csv',
      recordsProcessed: 156,
      totalRecords: 156,
      status: 'completed',
      progress: 100,
      startTime: '2:15 PM',
      eta: null
    },
    {
      id: 3,
      filename: 'prior_auth_requests.csv',
      recordsProcessed: 23,
      totalRecords: 67,
      status: 'error',
      progress: 34,
      startTime: '1:30 PM',
      eta: null
    },
    {
      id: 4,
      filename: 'monthly_verification.csv',
      recordsProcessed: 0,
      totalRecords: 134,
      status: 'queued',
      progress: 0,
      startTime: 'Queued',
      eta: null
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      case 'queued':
        return <Circle className="h-5 w-5 text-gray-500" />;
      default:
        return <div className="w-5 h-5 bg-info rounded-full" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600';
      case 'error':
        return 'text-red-600';
      case 'queued':
        return 'text-gray-500';
      default:
        return 'text-slate-800';
    }
  };

  const getProgressIndicatorClass = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-success';
      case 'error':
        return 'bg-error';
      case 'queued':
        return 'bg-muted-foreground';
      default:
        return 'bg-info';
    }
  };

  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-card" style={{ borderLeftColor: 'hsl(var(--border-accent))' }}>
      {/* Golden left border accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: 'hsl(var(--border-accent))' }} />

      <div className="flex flex-row items-center justify-between p-6 pb-4">
        <h3 className="text-lg font-semibold">Recent Batch Processing List</h3>
        <Button variant="outline" size="sm" onClick={() => navigate('/batch-processing')}>
          View All
        </Button>
      </div>
      <div className="px-4 xs:px-5 sm:px-6 pb-4 xs:pb-5 sm:pb-6">
        {/* Stats Row */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-3 xs:gap-4 sm:gap-5 md:gap-6 mb-6 xs:mb-7 sm:mb-8">
          <div className="bg-[hsl(200,45%,15%)] border border-[hsl(200,40%,25%)] rounded-xl p-3 xs:p-4 sm:p-5 md:p-6 text-center transition-all hover:shadow-md">
            <div className="text-xl xs:text-2xl sm:text-2xl md:text-3xl font-medium text-white mb-1 break-words">4</div>
            <div className="text-xs xs:text-sm sm:text-sm text-white/80 font-medium">Active Jobs</div>
          </div>
          <div className="bg-[hsl(200,45%,15%)] border border-[hsl(200,40%,25%)] rounded-xl p-3 xs:p-4 sm:p-5 md:p-6 text-center transition-all hover:shadow-md">
            <div className="text-xl xs:text-2xl sm:text-2xl md:text-3xl font-medium text-white mb-1 break-words">156</div>
            <div className="text-xs xs:text-sm sm:text-sm text-white/80 font-medium">Completed Today</div>
          </div>
          <div className="bg-[hsl(200,45%,15%)] border border-[hsl(200,40%,25%)] rounded-xl p-3 xs:p-4 sm:p-5 md:p-6 text-center transition-all hover:shadow-md">
            <div className="text-base xs:text-lg sm:text-xl md:text-2xl font-medium text-white mb-1 break-words">2 hrs 15 min</div>
            <div className="text-xs xs:text-sm sm:text-sm text-white/80 font-medium">Avg Processing</div>
          </div>
          <div className="bg-[hsl(200,45%,15%)] border border-[hsl(200,40%,25%)] rounded-xl p-3 xs:p-4 sm:p-5 md:p-6 text-center transition-all hover:shadow-md">
            <div className="text-xl xs:text-2xl sm:text-2xl md:text-3xl font-medium text-white mb-1 break-words">4/8</div>
            <div className="text-xs xs:text-sm sm:text-sm text-white/80 font-medium">Queue Capacity</div>
          </div>
        </div>

        {/* Batch Jobs List */}
        <div className="space-y-3 xs:space-y-4">
          {batchJobs.map((job) => (
            <div key={job.id} className="border border-border rounded-lg bg-muted/50 p-3 xs:p-4 space-y-2 xs:space-y-3">
              <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 xs:gap-0">
                <div className="flex items-center gap-2 xs:gap-3 flex-1 min-w-0 overflow-hidden">
                  {getStatusIcon(job.status)}
                  <span className="font-medium text-xs xs:text-sm sm:text-base text-foreground truncate">{job.filename}</span>
                </div>
                <div className="flex items-center gap-2 xs:gap-3 sm:gap-4 flex-shrink-0">
                  <span className={`text-xs xs:text-sm font-medium capitalize whitespace-nowrap ${getStatusColor(job.status)}`}>
                    {job.status}
                  </span>
                  {job.status === 'completed' && (
                    <Button variant="ghost" size="sm" className="p-1 h-7 w-7 xs:h-8 xs:w-8">
                      <Download className="h-3 w-3 xs:h-4 xs:w-4" />
                    </Button>
                  )}
                </div>
              </div>
              
              <div>
                <div className="text-xs xs:text-sm sm:text-sm text-muted-foreground mb-2 xs:mb-3">Progress</div>
                <Progress 
                  value={job.progress} 
                  className="mb-1" 
                  indicatorClassName={getProgressIndicatorClass(job.status)}
                />
                <div className="flex justify-between items-center text-[10px] xs:text-xs sm:text-xs text-muted-foreground">
                  <span>{job.progress}%</span>
                  <span className="whitespace-nowrap">{job.recordsProcessed.toLocaleString()} of {job.totalRecords.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="text-xs xs:text-sm sm:text-sm text-muted-foreground">
                <span>Started: {job.startTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentBatchProcessing;