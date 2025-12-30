using HotelRoomManagementAPI.Models;

namespace HotelRoomManagementAPI.Service
{
    public interface IRoomService
    {
        Task<List<Room>> GetRooms();
        Task AddRoom(Room room);
        Task UpdateRoomStatus(int roomId, RoomStatus status);
        Task<object> GetDashboardData();
    }
}
