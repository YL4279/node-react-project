using Microsoft.EntityFrameworkCore;
using server.DAL.Interface;
using server.Models;

namespace server.DAL
{
    public class UserDAL : IUserDAL
    {
        private readonly ChineseSaleContext _chSaContext;

        public UserDAL(ChineseSaleContext _chSaContext)
        {
            this._chSaContext = _chSaContext;
            
        }
       
        public async Task<List<User>> GetUsers()
        {

            return await _chSaContext.Users.ToListAsync();
        }
        public async Task<User> GetById(int id)
        {
            return await _chSaContext.Users.Where(u => u.Id == id).FirstOrDefaultAsync();

        }

        public async Task Post(User user)
        {
            _chSaContext.Users.Add(user);
            await _chSaContext.SaveChangesAsync();
        }

        public async Task<User> Put(User user)
        {
            _chSaContext.Users.Update(user);
            await _chSaContext.SaveChangesAsync();
            return user;
        }
        public async Task Delete(int id)
        {
            var user = await _chSaContext.Users.Where(u => u.Id == id).FirstOrDefaultAsync();
            _chSaContext.Users.Remove(user);
            await _chSaContext.SaveChangesAsync();
        }
    }
}
