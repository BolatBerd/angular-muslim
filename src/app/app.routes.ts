import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { PillarDetailsComponent } from './pages/pillar-details/pillar-details.component';
import { ImanComponent } from './pages/iman/iman.component';
import { AboutComponent } from './pages/about/about.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'pillar/:id', component: PillarDetailsComponent },
  { path: 'iman', component: ImanComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', component: NotFoundComponent }
];
