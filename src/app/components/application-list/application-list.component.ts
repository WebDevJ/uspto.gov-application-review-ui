import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

import {
    ApplicationRecord,
    ApplicationRecordRequest,
    ApplicationStatus
} from '../../models/application-record';

import { ApplicationRecordService } from '../../services/application-record.service';
import { ApplicationDetailComponent } from '../application-detail/application-detail.component';

@Component({
    selector: 'app-application-list',
    standalone: true,
    imports: [CommonModule, FormsModule, ApplicationDetailComponent],
    templateUrl: './application-list.component.html',
    styleUrl: './application-list.component.scss'
})
export class ApplicationListComponent implements OnInit {
    applications: ApplicationRecord[] = [];
    selectedApplication: ApplicationRecord | null = null;

    selectedStatus: ApplicationStatus | '' = '';
    loading = false;
    errorMessage = '';
    successMessage = '';

    statuses: ApplicationStatus[] = [
        'PENDING',
        'UNDER_REVIEW',
        'APPROVED',
        'REJECTED',
        'ABANDONED'
    ];

    newApplication: ApplicationRecordRequest = {
        applicationNumber: '',
        title: '',
        applicantName: '',
        status: 'PENDING',
        filingDate: '',
        assignedUnit: ''
    };

    constructor(private readonly applicationRecordService: ApplicationRecordService) { }

    ngOnInit(): void {
        this.loadApplications();
    }

    loadApplications(): void {
        this.loading = true;
        this.errorMessage = '';
        this.successMessage = '';

        this.applicationRecordService
            .getApplications(this.selectedStatus)
            .pipe(finalize(() => (this.loading = false)))
            .subscribe({
                next: (applications) => {
                    this.applications = applications;

                    if (applications.length > 0 && !this.selectedApplication) {
                        this.selectedApplication = applications[0];
                    }

                    if (applications.length === 0) {
                        this.selectedApplication = null;
                    }
                },
                error: () => {
                    this.errorMessage =
                        'Unable to load application records. Confirm the Spring Boot API is running.';
                }
            });
    }

    selectApplication(application: ApplicationRecord): void {
        this.selectedApplication = application;
    }

    createApplication(): void {
        this.loading = true;
        this.errorMessage = '';
        this.successMessage = '';

        this.applicationRecordService
            .createApplication(this.newApplication)
            .pipe(finalize(() => (this.loading = false)))
            .subscribe({
                next: (createdApplication) => {
                    this.successMessage = `Application ${createdApplication.applicationNumber} was created.`;
                    this.selectedApplication = createdApplication;
                    this.resetForm();
                    this.loadApplications();
                },
                error: (error) => {
                    this.errorMessage =
                        error?.error?.message ||
                        'Unable to create application. Check the form values and try again.';
                }
            });
    }

    resetForm(): void {
        this.newApplication = {
            applicationNumber: '',
            title: '',
            applicantName: '',
            status: 'PENDING',
            filingDate: '',
            assignedUnit: ''
        };
    }
}