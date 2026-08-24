
using server.Models;

namespace server.BLL.Interface
{
    public interface IUserService
    {
        Task Post(User user);
        Task<User> GetById(int id);
        Task Delete(int id);
        Task<User> Put(User user);
        Task<List<User>> GetUsers();
    }
}
