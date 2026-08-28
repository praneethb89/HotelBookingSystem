import { Component, OnInit } from '@angular/core';

import { Guest } from '../../model/guest';
import { GuestService } from '../../services/guest';

@Component({
  selector: 'app-guests',
  standalone: false,
  templateUrl: './guests.html',
  styleUrl: './guests.css',
})
export class Guests implements OnInit {

  guests: Guest[] = [];

  constructor(private guestService: GuestService) {
  }

  ngOnInit(): void {
    this.loadGuests();
  }

  loadGuests(): void {
    this.guests = this.guestService.getGuests();
  }

  deleteGuest(guest: Guest): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete ' + guest.name + '?'
    );

    if (confirmDelete) {
      this.guestService.deleteGuest(guest.guestId);
      this.loadGuests();
    }
  }
}