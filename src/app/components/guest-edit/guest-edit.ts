import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Guest } from '../../model/guest';
import { GuestService } from '../../services/guest';

@Component({
  selector: 'app-guest-edit',
  standalone: false,
  templateUrl: './guest-edit.html',
  styleUrl: './guest-edit.css',
})
export class GuestEdit implements OnInit {

  guest: Guest = {
    guestId: 0,
    name: '',
    email: '',
    phone: ''
  };

  constructor(
    private guestService: GuestService,
    private route: ActivatedRoute,
    private router: Router
  ) {
  }

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    const retrievedGuest = this.guestService.getGuestById(id);

    if (retrievedGuest) {
      this.guest = { ...retrievedGuest };
    }
  }

  updateGuest(): void {

    this.guestService.updateGuest(this.guest);

    this.router.navigate(['/guests']);
  }
}