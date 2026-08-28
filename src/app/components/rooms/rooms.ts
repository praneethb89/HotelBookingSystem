import { Component, OnInit } from '@angular/core';
import { Room } from '../../model/room';
import { RoomService } from '../../services/room';

@Component({
  selector: 'app-rooms',
  standalone: false,
  templateUrl: './rooms.html',
  styleUrl: './rooms.css',
})
export class Rooms implements OnInit {

  rooms: Room[] = [];

  constructor(private roomService: RoomService) {
  }

  ngOnInit(): void {
    this.loadRooms();
  }

  loadRooms(): void {
    this.rooms = this.roomService.getRooms();
  }

  deleteRoom(room: Room): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete Room ' +
      room.roomNumber +
      '?'
    );

    if (confirmDelete) {
      this.roomService.deleteRoom(room.roomId);
      this.loadRooms();
    }
  }

  selectedRoom: Room | null = null;

  viewRoom(room: Room): void {
    this.selectedRoom = room;
  }

  receiveRoom(room: Room): void {
    console.log('Room received from child:', room);
  }

  selectedRooms: Room[] = [];

  receiveRooms(rooms: Room[]): void {
    this.selectedRooms = [...rooms];
  }
  
}