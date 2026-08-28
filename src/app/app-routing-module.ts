import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Rooms } from './components/rooms/rooms';
import { RoomAdd } from './components/room-add/room-add';
import { RoomDetails } from './components/room-details/room-details';
import { RoomEdit } from './components/room-edit/room-edit';

import { Guests } from './components/guests/guests';
import { GuestAdd } from './components/guest-add/guest-add';
import { GuestEdit } from './components/guest-edit/guest-edit';
import { GuestDetails } from './components/guest-details/guest-details';

import { Reservations } from './components/reservations/reservations';
import { ReservationAdd } from './components/reservation-add/reservation-add';
import { ReservationDetails } from './components/reservation-details/reservation-details';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'rooms',
    pathMatch: 'full'
  },
  {
    path: 'rooms',
    component: Rooms
  },
  {
    path: 'rooms/add',
    component: RoomAdd
  },
  {
    path: 'rooms/view/:id',
    component: RoomDetails
  },
  {
    path: 'rooms/edit/:id',
    component: RoomEdit
  },
  {
    path: 'guests',
    component: Guests
  },
  {
    path: 'guests/add',
    component: GuestAdd
  },
  {
    path: 'guests/edit/:id',
    component: GuestEdit
  },
  {
    path: 'guests/view/:id',
    component: GuestDetails
  },
  {
    path: 'reservations',
    component: Reservations
  },
  {
    path: 'reservations/add',
    component: ReservationAdd
  },
  {
    path: 'reservations/view/:id',
    component: ReservationDetails
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}