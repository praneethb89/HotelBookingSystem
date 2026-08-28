import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Room } from '../../model/room';
import { RoomService } from '../../services/room';

@Component({
  selector: 'app-room-edit',
  standalone: false,
  templateUrl: './room-edit.html',
  styleUrl: './room-edit.css',
})
export class RoomEdit implements OnInit {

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
    private route: ActivatedRoute,
    private router: Router
  ) {
  }

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    const retrievedRoom = this.roomService.getRoomById(id);

    if (retrievedRoom) {
      this.room = { ...retrievedRoom };
    }
  }

  updateRoom(): void {

    this.roomService.updateRoom(this.room);

    this.router.navigate(['/rooms']);
  }
}