using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using server.BLL.Interface;
using server.Models;
using server.Models.DTO;


// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly IUserService userService;
        private readonly IMapper mapper;
        private readonly ILogger<UserController> logger;

        public UserController(IUserService userService, IMapper mapper, ILogger<UserController> logger)
        {
            this.userService = userService; 
            this.mapper = mapper;
            this.logger = logger;
            
        }
        // GET: api/<UserController>
        [HttpGet]
        public async Task<IEnumerable<User>> Get()
        {
            return await userService.GetUsers(); 
        }

        // GET api/<UserController>/5
        [HttpGet("{id}")]
        public async Task<ActionResult<User>> Get(int id)
        {
            try
            {
                return await userService.GetById(id);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(ex.Message);
            }
           
        }

        // POST api/<UserController>
        [HttpPost]
        public async Task<ActionResult> Post([FromBody] UserDTO userDTO)
        {
            try
            {
                logger.LogInformation($"Add user: user name: {userDTO.Username} - {userDTO.Email}");
                logger.LogDebug($"Add user debug:{userDTO.Username} - {userDTO.Email} ");
                var user = mapper.Map<User>(userDTO);
                await userService.Post(user);
                return Ok(userDTO);
            }
            catch(ArgumentException ex)
            {
                logger.LogError(ex, "AddUser failed with ArgumentException");
                return Conflict();
            }
            catch(Exception ex)
            {
                logger.LogError(ex, "AddUser failed");
                throw ex;
            }
        }

        // PUT api/<UserController>/5
        [HttpPut("{id}")]
        public async Task<ActionResult> Put(int id, [FromBody] UserDTO userDTO)
        {
            try 
            {
                logger.LogInformation($"put user: user name: {userDTO.Username} - {userDTO.Email}");
                logger.LogDebug($"put user: user name: {userDTO.Username} - {userDTO.Email}");
                var c = mapper.Map<User>(userDTO);
                c.Id = id;
                await userService.Put(c);
                return Ok(userDTO);
            }
            catch(ArgumentException ex)
            {
                logger.LogError(ex, "putUser failed with ArgumentException");
                return Conflict();
            }
            catch(Exception ex)
            {
                logger.LogError(ex, "putUser failed");
                throw ex;
            }
            
        }

        // DELETE api/<UserController>/5
        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            try
            {
                logger.LogInformation($"Delete user: user id: {id}");
                logger.LogDebug($"Delete user: user id: {id}");
                await userService.Delete(id);
                return Ok();
            }
            catch (ArgumentException ex)
            {
                logger.LogError(ex, "DeleteUser failed with ArgumentException");
                return Conflict();
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "DeleteUser failed");
                throw ex;
            }
            
        }
    }
}
