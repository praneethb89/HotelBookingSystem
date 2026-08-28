import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Room } from '../../model/room';

@Component({
  selector: 'app-room-details',
  standalone: false,
  templateUrl: './room-details.html',
  styleUrl: './room-details.css',
})
export class RoomDetails {

  @Input()
  room!: Room;

  selectedRooms: Room[] = [];

  @Output()
  roomSelected = new EventEmitter<Room>();

  @Output()
  roomsSelected = new EventEmitter<Room[]>();

  selectRoom(): void {

    this.roomSelected.emit(this.room);

    const alreadySelected = this.selectedRooms.some(
      selectedRoom => selectedRoom.roomId === this.room.roomId
    );

    if (!alreadySelected) {
      this.selectedRooms.push(this.room);
    }
  }

  sendSelectedRooms(): void {
    this.roomsSelected.emit([...this.selectedRooms]);
  }
}