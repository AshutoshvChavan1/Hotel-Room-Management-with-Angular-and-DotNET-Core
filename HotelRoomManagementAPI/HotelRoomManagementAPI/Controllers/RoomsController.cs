using HotelRoomManagementAPI.Models;
using HotelRoomManagementAPI.Service;
using Microsoft.AspNetCore.Mvc;

namespace HotelRoomManagementAPI.Controllers
{
    [ApiController]
    [Route("api/rooms")]
    public class RoomsController : ControllerBase
    {
        private readonly IRoomService _service;

        public RoomsController(IRoomService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetRooms()
        {
            return Ok(await _service.GetRooms());
        }

        [HttpPost]
        public async Task<IActionResult> AddRoom(Room room)
        {
            await _service.AddRoom(room);
            return Ok();
        }

        //[HttpPut("{id}/status")]
        //public async Task<IActionResult> UpdateStatus(int id, RoomStatus status)
        //{
        //    await _service.UpdateRoomStatus(id, status);
        //    return Ok();
        //}
        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateStatusDto dto)
        {
            await _service.UpdateRoomStatus(id, dto.Status);
            return Ok();
        }
    }

}
