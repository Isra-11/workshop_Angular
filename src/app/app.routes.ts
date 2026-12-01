import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { ConferenceDetail } from './components/conference-detail/conference-detail';
import { FriendsList } from './components/friends-list/friends-list';
import { Notification } from './components/notification/notification';
import { Profile } from './components/profile/profile';
import { ErrorPage } from './components/error-page/error-page';
export const routes: Routes = [
    {path: '', redirectTo: 'confList', pathMatch: 'full'},
    {path: 'confList', component: ConferenceList},
    {path: 'confDetail', component: ConferenceDetail},
    {path: 'friendList', component: FriendsList},
    {path: 'notification', component: Notification},
    {path: 'profile', component: Profile},
    {path: '**', component: ErrorPage}
];
