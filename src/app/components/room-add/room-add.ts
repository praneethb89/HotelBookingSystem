import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { Room } from '../../model/room';
import { RoomService } from '../../services/room';

@Component({
  selector: 'app-room-add',
  standalone: false,
  templateUrl: './room-add.html',
  styleUrl: './room-add.css',
})
export class RoomAdd {

  room: Room = {
    roomId: 0,
    roomNumber: '',
    roomType: '',
    pricePerNight: 0,
    capacity: 0,
    status: 'AVAILABLE'
  };

  constructor(
    private roomService: RoomService,
    private router: Router
  ) {
  }

  saveRoom(): void {

    this.roomService.addRoom(this.room);

    this.router.navigate(['/rooms']);
  }
}