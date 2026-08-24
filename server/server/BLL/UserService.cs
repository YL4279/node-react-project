using server.BLL.Interface;
using server.DAL.Interface;
using server.Models;
using System.Data;

namespace server.BLL
{
    public class UserService:IUserService
    {
        private readonly IUserDAL _userDAL;

        public UserService(IUserDAL userDAL)
        {
            this._userDAL = userDAL;
        }
        public Task<List<User>> GetUsers()
        {
            return _userDAL.GetUsers();
        }
        public async Task<User> GetById(int id)
        {
            var user = await _userDAL.GetById(id);
            if (user == null)
            {
                throw new KeyNotFoundException();
            }
            return user;
            }
        public async Task Post(User user)
        {
            await _userDAL.Post(user);
        }
        public async Task Delete(int id)
        {
            await _userDAL.Delete(id);
        }

        public async Task<User> Put(User user)
        {
            return await _userDAL.Put(user);
        }
    }
}
