import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { Guest } from '../../model/guest';
import { GuestService } from '../../services/guest';

@Component({
  selector: 'app-guest-add',
  standalone: false,
  templateUrl: './guest-add.html',
  styleUrl: './guest-add.css',
})
export class GuestAdd {

  guest: Guest = {
    guestId: 0,
    name: '',
    email: '',
    phone: ''
  };

  constructor(
    private guestService: GuestService,
    private router: Router
  ) {
  }

  saveGuest(): void {

    this.guestService.addGuest(this.guest);

    this.router.navigate(['/guests']);
  }
}