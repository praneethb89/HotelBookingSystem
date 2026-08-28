import { Injectable } from '@angular/core';
import { Room } from '../model/room';

@Injectable({
  providedIn: 'root'
})
export class RoomService {

  private rooms: Room[] = [
    {
      roomId: 101,
      roomNumber: '101',
      roomType: 'Single',
      pricePerNight: 2500,
      capacity: 1,
      status: 'AVAILABLE'
    },
    {
      roomId: 102,
      roomNumber: '102',
      roomType: 'Double',
      pricePerNight: 4000,
      capacity: 2,
      status: 'AVAILABLE'
    },
    {
      roomId: 103,
      roomNumber: '103',
      roomType: 'Deluxe',
      pricePerNight: 6000,
      capacity: 3,
      status: 'BOOKED'
    },
    {
      roomId: 104,
      roomNumber: '104',
      roomType: 'Suite',
      pricePerNight: 9000,
      capacity: 4,
      status: 'AVAILABLE'
    }
  ];

  getRooms(): Room[] {
    return this.rooms;
  }

  getRoomById(id: number): Room | undefined {
    return this.rooms.find(room => room.roomId === id);
  }

  addRoom(room: Room): void {

    const newId =
      this.rooms.length > 0
        ? Math.max(...this.rooms.map(room => room.roomId)) + 1
        : 101;

    room.roomId = newId;

    this.rooms.push(room);
  }

  updateRoom(updatedRoom: Room): void {

    const index = this.rooms.findIndex(
      room => room.roomId === updatedRoom.roomId
    );

    if (index !== -1) {
      this.rooms[index] = updatedRoom;
    }
  }

  deleteRoom(id: number): void {

    this.rooms = this.rooms.filter(
      room => room.roomId !== id
    );
  }
}