import { Routes } from '@angular/router';
import CountryLayout from './pages/country-layout/country-layout';
import Capital from './pages/capital/capital';

const routes: Routes = [
    {
        path: '',
        component: CountryLayout,
        children: [
            {
                path: 'code/:code',
                loadComponent: () => import('./pages/country/country'),
                pathMatch: 'full'
            },
            {
                path: 'capital',
                // component: Capital
                loadComponent: () => import('./pages/capital/capital'),
                pathMatch: 'full'

            },
            {
                path: 'name',
                loadComponent: () => import('./pages/name/name'),
                pathMatch: 'full'

            },
            {
                path: 'region',
                loadComponent: () => import('./pages/region/region'),
                pathMatch: 'full'
            },
            {
                path: '**',
                redirectTo: '/country/capital',
                pathMatch: 'full'
            }
        ]
    },
    {
        path: '**',
        redirectTo: '/country/capital',
    }

];

export default routes;