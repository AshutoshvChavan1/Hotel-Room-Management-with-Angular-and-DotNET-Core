import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
import { RoomService } from '../../services/room.service';
import { Room } from '../../models/room.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  dashboardData: any;
  rooms: Room[] = [];
  filteredRooms: Room[] = [];
  activeFilter = 'all';

  // Add Room modal variables
  showAddRoomModal = false;
  newRoom: Room = {
    roomId: 0,
    roomNumber: '',
    roomType: '',
    price: 0,
    status: 1
  };

  // Modify Room Status modal variables
  showModifyStatusModal = false;
  selectedRoomId: number | null = null;
  selectedRoomStatus: number = 1;

  constructor(
    private dashboardService: DashboardService,
    private roomService: RoomService
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
    this.loadRooms();
  }

  // ------------------- Dashboard -------------------
  loadDashboard() {
    this.dashboardService.getDashboardData().subscribe({
      next: data => this.dashboardData = data,
      error: err => console.error(err)
    });
  }

  // ------------------- Rooms -------------------
  loadRooms() {
    this.roomService.getRooms().subscribe({
      next: data => {
        this.rooms = data;
        this.filteredRooms = data;
      },
      error: err => console.error(err)
    });
  }

  filterRooms(status: string) {
    this.activeFilter = status;
    if (status === 'all') {
      this.filteredRooms = this.rooms;
      return;
    }
    const statusMap: any = { available: 1, occupied: 2, maintenance: 3, cleaning: 4 };
    this.filteredRooms = this.rooms.filter(r => r.status === statusMap[status]);
  }

  getStatusClass(status: number): string {
    switch (status) {
      case 1: return 'available';
      case 2: return 'occupied';
      case 3: return 'maintenance';
      case 4: return 'cleaning';
      default: return '';
    }
  }

  // ------------------- Add Room -------------------
  addRoom() {
    this.showAddRoomModal = true;
  }

  submitAddRoom() {
    if (!this.newRoom.roomNumber || !this.newRoom.roomType || this.newRoom.price <= 0) {
      alert('Please fill all fields correctly!');
      return;
    }

    this.roomService.addRoom(this.newRoom).subscribe({
      next: () => {
        alert('Room added successfully!');
        this.loadRooms();
        this.loadDashboard();
        this.showAddRoomModal = false;
        // Reset form
        this.newRoom = { roomId: 0, roomNumber: '', roomType: '', price: 0, status: 1 };
      },
      error: err => {
        console.error(err);
        alert('Error adding room.');
      }
    });
  }

  closeAddRoomModal() {
    this.showAddRoomModal = false;
  }

  // ------------------- Modify Room Status -------------------
  openModifyStatus() {
    if (this.filteredRooms.length === 0) {
      alert('No rooms to modify.');
      return;
    }
    this.showModifyStatusModal = true;
    this.selectedRoomId = this.filteredRooms[0].roomId; // default selected room
    this.selectedRoomStatus = this.filteredRooms[0].status;
  }

  // submitModifyStatus() {
  //   if (this.selectedRoomId == null) return;

  //   this.roomService.updateRoomStatus(this.selectedRoomId, this.selectedRoomStatus).subscribe({
  //     next: () => {
  //       alert('Room status updated successfully!');
  //       this.loadRooms();
  //       this.loadDashboard();
  //       this.closeModifyStatusModal();
  //     },
  //     error: err => {
  //       console.error(err);
  //       alert('Error updating room status.');
  //     }
  //   });
  // }
  submitModifyStatus() {
  if (this.selectedRoomId == null) return;

  this.roomService.updateRoomStatus(this.selectedRoomId, this.selectedRoomStatus).subscribe({
    next: () => {
      alert('Room status updated successfully!');
      this.loadRooms();
      this.loadDashboard();
      this.closeModifyStatusModal();
    },
    error: err => {
      console.error(err);
      alert('Error updating room status.');
    }
  });
}

//   submitModifyStatus() {
//   if (this.selectedRoomId == null) return;

//   // Convert string to number
//   const status = Number(this.selectedRoomStatus);

//   this.roomService.updateRoomStatus(this.selectedRoomId, status).subscribe({
//     next: () => {
//       alert('Room status updated successfully!');
//       this.loadRooms();
//       this.loadDashboard();
//       this.closeModifyStatusModal();
//     },
//     error: err => {
//       console.error(err);
//       alert('Error updating room status.');
//     }
//   });
// }


  closeModifyStatusModal() {
    this.showModifyStatusModal = false;
  }
}
