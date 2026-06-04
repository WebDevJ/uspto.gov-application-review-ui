import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApplicationRecord } from '../../models/application-record';

@Component({
    selector: 'app-application-detail',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './application-detail.component.html',
    styleUrl: './application-detail.component.scss'
})
export class ApplicationDetailComponent {
    @Input() application: ApplicationRecord | null = null;
}