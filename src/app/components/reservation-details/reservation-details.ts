import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Reservation } from '../../model/reservation';
import { ReservationService } from '../../services/reservation';

@Component({
  selector: 'app-reservation-details',
  standalone: false,
  templateUrl: './reservation-details.html',
  styleUrl: './reservation-details.css',
})
export class ReservationDetails implements OnInit {

  reservation?: Reservation;

  constructor(
    private reservationService: ReservationService,
    private route: ActivatedRoute
  ) {
  }

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.reservation =
      this.reservationService
        .getReservationById(id);
  }
}