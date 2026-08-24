using server.Models;
using Microsoft.EntityFrameworkCore;

namespace server.DAL
{
    public class ChineseSaleContext: DbContext
    {
        public DbSet<User> Users { get; set; }
        public DbSet<Gift> Gifts { get; set; }
        public DbSet<Ticket> Ticket { get; set; }
        public DbSet<Donor> Donors { get; set; }

        public ChineseSaleContext(DbContextOptions<ChineseSaleContext> options):base(options)
        {    
        }
      
    }
}
