export type ApplicationStatus =
    | 'PENDING'
    | 'UNDER_REVIEW'
    | 'APPROVED'
    | 'REJECTED'
    | 'ABANDONED';

export interface ApplicationRecord {
    applicationNumber: string;
    title: string;
    applicantName: string;
    status: ApplicationStatus;
    filingDate: string;
    assignedUnit: string;
    lastUpdated: string;
}

export interface ApplicationRecordRequest {
    applicationNumber: string;
    title: string;
    applicantName: string;
    status: ApplicationStatus;
    filingDate: string;
    assignedUnit: string;
}