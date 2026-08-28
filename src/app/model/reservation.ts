import { Guest } from './guest';
import { Room } from './room';

export interface Reservation {
  reservationId: number;
  guest: Guest;
  rooms: Room[];
  checkInDate: Date;
  checkOutDate: Date;
  numberOfGuests: number;
  totalAmount: number;
  status: string;
}