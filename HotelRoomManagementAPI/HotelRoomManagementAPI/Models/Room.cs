namespace HotelRoomManagementAPI.Models
{
    public class Room
    {
        public int RoomId { get; set; }
        public string RoomNumber { get; set; }
        public string RoomType { get; set; }
        public decimal Price { get; set; }
        public RoomStatus Status { get; set; }
    }
}
