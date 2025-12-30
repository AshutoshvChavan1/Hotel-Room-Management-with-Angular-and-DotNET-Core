import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Room } from '../models/room.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RoomService {

  private apiUrl = `${environment.apiBaseUrl}/rooms`;

  constructor(private http: HttpClient) {}

  getRooms(): Observable<Room[]> {
    return this.http.get<Room[]>(this.apiUrl);
  }
  addRoom(room: Room) {
  return this.http.post(this.apiUrl, room);
}
// updateRoomStatus(roomId: number, status: number) {
//   return this.http.put(`${this.apiUrl}/${roomId}/status`, status);
// }

updateRoomStatus(roomId: number, status: number) {
  return this.http.put(`${this.apiUrl}/${roomId}/status`, { status: status });
}


}
