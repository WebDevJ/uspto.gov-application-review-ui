import { Routes } from '@angular/router';
import { ApplicationListComponent } from './components/application-list/application-list.component';

export const routes: Routes = [
    {
        path: '',
        component: ApplicationListComponent
    },
    {
        path: '**',
        redirectTo: ''
    }
];