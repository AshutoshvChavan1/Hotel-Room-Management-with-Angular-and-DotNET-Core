using HotelRoomManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace HotelRoomManagementAPI.Data
{
    public class ApplicationDbContext :DbContext
    {
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Room> Rooms { get; set; }
    }
}
