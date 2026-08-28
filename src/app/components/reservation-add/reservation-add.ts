import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { Guest } from '../../model/guest';
import { Room } from '../../model/room';
import { Reservation } from '../../model/reservation';

import { GuestService } from '../../services/guest';
import { RoomService } from '../../services/room';
import { ReservationService } from '../../services/reservation';

@Component({
  selector: 'app-reservation-add',
  standalone: false,
  templateUrl: './reservation-add.html',
  styleUrl: './reservation-add.css',
})
export class ReservationAdd {

  guests: Guest[] = [];
  rooms: Room[] = [];

  selectedGuestId: number = 0;
  selectedRoomIds: number[] = [];

  checkInDate: string = '';
  checkOutDate: string = '';
  numberOfGuests: number = 1;

  constructor(
    private guestService: GuestService,
    private roomService: RoomService,
    private reservationService: ReservationService,
    private router: Router
  ) {

    this.guests = this.guestService.getGuests();

    this.rooms = this.roomService
      .getRooms()
      .filter(room => room.status === 'AVAILABLE');
  }

  toggleRoom(roomId: number): void {

    const index =
      this.selectedRoomIds.indexOf(roomId);

    if (index === -1) {
      this.selectedRoomIds.push(roomId);
    } else {
      this.selectedRoomIds.splice(index, 1);
    }
  }

  calculateTotal(): number {

    if (
      !this.checkInDate ||
      !this.checkOutDate
    ) {
      return 0;
    }

    const checkIn =
      new Date(this.checkInDate);

    const checkOut =
      new Date(this.checkOutDate);

    const milliseconds =
      checkOut.getTime() - checkIn.getTime();

    const numberOfNights =
      milliseconds / (1000 * 60 * 60 * 24);

    if (numberOfNights <= 0) {
      return 0;
    }

    const selectedRooms =
      this.rooms.filter(room =>
        this.selectedRoomIds.includes(room.roomId)
      );

    const pricePerNight =
      selectedRooms.reduce(
        (total, room) =>
          total + room.pricePerNight,
        0
      );

    return pricePerNight * numberOfNights;
  }

  createReservation(): void {

    const guest = this.guests.find(
      guest =>
        guest.guestId === Number(this.selectedGuestId)
    );

    const selectedRooms = this.rooms.filter(
      room =>
        this.selectedRoomIds.includes(room.roomId)
    );

    if (
      !guest ||
      selectedRooms.length === 0 ||
      !this.checkInDate ||
      !this.checkOutDate
    ) {
      return;
    }

    const totalAmount = this.calculateTotal();

    if (totalAmount <= 0) {
      return;
    }

    const bookedRooms: Room[] = selectedRooms.map(room => {

      const bookedRoom: Room = {
        ...room,
        status: 'BOOKED'
      };

      this.roomService.updateRoom(bookedRoom);

      return bookedRoom;
    });

    const reservation: Reservation = {

      reservationId: 0,

      guest: guest,

      rooms: bookedRooms,

      checkInDate: new Date(this.checkInDate),

      checkOutDate: new Date(this.checkOutDate),

      numberOfGuests: this.numberOfGuests,

      totalAmount: totalAmount,

      status: 'CONFIRMED'
    };

    this.reservationService.addReservation(reservation);

    this.router.navigate(['/reservations']);
  }
}