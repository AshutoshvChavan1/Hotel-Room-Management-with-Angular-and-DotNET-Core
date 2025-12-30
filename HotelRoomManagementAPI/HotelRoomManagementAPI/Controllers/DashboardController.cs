using HotelRoomManagementAPI.Service;
using Microsoft.AspNetCore.Mvc;

namespace HotelRoomManagementAPI.Controllers
{
    [ApiController]
    [Route("api/dashboard")]
    public class DashboardController : ControllerBase
    {
        private readonly IRoomService _service;

        public DashboardController(IRoomService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetDashboard()
        {
            return Ok(await _service.GetDashboardData());
        }
    }

}
