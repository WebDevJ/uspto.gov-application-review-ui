import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
    ApplicationRecord,
    ApplicationRecordRequest,
    ApplicationStatus
} from '../models/application-record';

import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ApplicationRecordService {
    private readonly apiUrl = `${environment.apiBaseUrl}/api/applications`;

    constructor(private readonly http: HttpClient) { }

    getApplications(status?: ApplicationStatus | ''): Observable<ApplicationRecord[]> {
        let params = new HttpParams();

        if (status) {
            params = params.set('status', status);
        }

        return this.http.get<ApplicationRecord[]>(this.apiUrl, { params });
    }

    getApplicationByNumber(applicationNumber: string): Observable<ApplicationRecord> {
        return this.http.get<ApplicationRecord>(`${this.apiUrl}/${applicationNumber}`);
    }

    createApplication(request: ApplicationRecordRequest): Observable<ApplicationRecord> {
        return this.http.post<ApplicationRecord>(this.apiUrl, request);
    }
}