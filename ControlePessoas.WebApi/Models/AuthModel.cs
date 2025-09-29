using ControlePessoas.Domain.Entities;
using System.ComponentModel.DataAnnotations;

namespace ControlePessoas.WebApi.Models
{
    public class AuthModel
    {
        public string accessToken { get; set; } = string.Empty;
        public Usuario User { get; set; }
    }

    public class LoginModel
    {
        public string email { get; set; } = string.Empty;
        public string password { get; set; } = string.Empty;
    }
    public class TokenRequestModel
    {
        public string accessToken { get; set; }
        public bool isUserAssinante { get; set; } = false;
    }

    public class ResetPasswordModel
    {
        [Required]
        [DataType(DataType.Password)]
        public string Password { get; set; }
        [DataType(DataType.Password)]
        [Compare("Password", ErrorMessage = "A senha e a senha de confirmação não coincidem.")]
        public string ConfirmPassword { get; set; }
        public string Id { get; set; }
        public string Token { get; set; }
    }
}
