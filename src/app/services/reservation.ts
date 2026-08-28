import { Injectable } from '@angular/core';
import { Reservation } from '../model/reservation';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private reservations: Reservation[] = [];

  getReservations(): Reservation[] {
    return this.reservations;
  }

  getReservationById(id: number): Reservation | undefined {
    return this.reservations.find(
      reservation => reservation.reservationId === id
    );
  }

  addReservation(reservation: Reservation): void {

    const newId =
      this.reservations.length > 0
        ? Math.max(
          ...this.reservations.map(
            reservation => reservation.reservationId
          )
        ) + 1
        : 1;

    reservation.reservationId = newId;

    this.reservations.push(reservation);
  }

  deleteReservation(id: number): void {
    this.reservations = this.reservations.filter(
      reservation => reservation.reservationId !== id
    );
  }
}