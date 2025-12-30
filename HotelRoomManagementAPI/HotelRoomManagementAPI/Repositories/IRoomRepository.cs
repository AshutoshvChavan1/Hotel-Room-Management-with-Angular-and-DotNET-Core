using HotelRoomManagementAPI.Models;

namespace HotelRoomManagementAPI.Repositories
{
    public interface IRoomRepository
    {
        Task<List<Room>> GetAllRooms();
        Task AddRoom(Room room);
        Task UpdateRoom(Room room);
    }
}
