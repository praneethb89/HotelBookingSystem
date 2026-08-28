import { Component, OnInit } from '@angular/core';

import { Reservation } from '../../model/reservation';
import { ReservationService } from '../../services/reservation';

@Component({
  selector: 'app-reservations',
  standalone: false,
  templateUrl: './reservations.html',
  styleUrl: './reservations.css',
})
export class Reservations implements OnInit {

  reservations: Reservation[] = [];

  constructor(
    private reservationService: ReservationService
  ) {
  }

  ngOnInit(): void {
    this.loadReservations();
  }

  loadReservations(): void {
    this.reservations =
      this.reservationService.getReservations();
  }

  deleteReservation(id: number): void {

    const confirmDelete =
      confirm('Are you sure you want to delete this reservation?');

    if (confirmDelete) {
      this.reservationService.deleteReservation(id);
      this.loadReservations();
    }
  }
}