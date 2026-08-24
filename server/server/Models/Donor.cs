namespace server.Models
{
    public class Donor
    {
        public int Id { get; set; }
        public string FitstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string Phone { get; set; }
        public string Adress { get; set; }
        public IEnumerable<Gift> Donations { get; set; } = Enumerable.Empty<Gift>();

    }
}
