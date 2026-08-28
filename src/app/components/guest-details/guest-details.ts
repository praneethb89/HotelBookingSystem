import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Guest } from '../../model/guest';
import { GuestService } from '../../services/guest';

@Component({
  selector: 'app-guest-details',
  standalone: false,
  templateUrl: './guest-details.html',
  styleUrl: './guest-details.css',
})
export class GuestDetails implements OnInit {

  guest?: Guest;

  constructor(
    private guestService: GuestService,
    private route: ActivatedRoute
  ) {
  }

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.guest =
      this.guestService.getGuestById(id);
  }
}