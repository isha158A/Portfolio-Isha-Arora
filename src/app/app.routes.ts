import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { Projects } from './pages/projects/projects';
import { Education } from './pages/education/education';
import { Skills } from './pages/skills/skills';
export const routes: Routes = [
  { path: '', component: Home },
    { path: 'education', component: Education },
  { path: 'contact', component: Contact },
    { path: 'skills', component: Skills },
  { path: 'project', component: Projects },


];

