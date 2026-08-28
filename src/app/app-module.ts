import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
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

@NgModule({
  declarations: [
    App,
    Rooms,
    RoomAdd,
    RoomDetails,
    RoomEdit,
    Guests,
    GuestAdd,
    GuestEdit,
    GuestDetails,
    Reservations,
    ReservationAdd,
    ReservationDetails,
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
