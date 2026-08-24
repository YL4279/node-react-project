using AutoMapper;
using server.Models;
using server.Models.DTO;

namespace server
{
    public class ChineseSaleProfile: Profile
    {
        public ChineseSaleProfile()
        {
            CreateMap<UserDTO, User>();
        }                
    }
}
