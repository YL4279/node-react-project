namespace server.Models
{
    public class Ticket
    {
        public int Id { get; set; }
        public Gift gift { get; set; }
        public User Buyer { get; set; }
    }
}
