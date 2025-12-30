using HotelRoomManagementAPI.Models;
using HotelRoomManagementAPI.Repositories;

namespace HotelRoomManagementAPI.Service
{
    public class RoomService : IRoomService
    {
        private readonly IRoomRepository _repo;

        public RoomService(IRoomRepository repo)
        {
            _repo = repo;
        }

        public async Task<List<Room>> GetRooms()
        {
            return await _repo.GetAllRooms();
        }

        public async Task AddRoom(Room room)
        {
            await _repo.AddRoom(room);
        }

        public async Task UpdateRoomStatus(int roomId, RoomStatus status)
        {
            var room = (await _repo.GetAllRooms()).First(r => r.RoomId == roomId);
            room.Status = status;
            await _repo.UpdateRoom(room);
        }

        public async Task<object> GetDashboardData()
        {
            var rooms = await _repo.GetAllRooms();

            return new
            {
                TotalRooms = rooms.Count,
                OccupiedRooms = rooms.Count(r => r.Status == RoomStatus.Occupied),
                AvailableRooms = rooms.Count(r => r.Status == RoomStatus.Available),
                RevenueToday = rooms
                    .Where(r => r.Status == RoomStatus.Occupied)
                    .Sum(r => r.Price)
            };
        }
    }
}
