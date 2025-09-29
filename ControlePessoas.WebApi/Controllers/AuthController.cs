using ControlePessoas.Domain.Entities;
using ControlePessoas.WebApi.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Net.Mail;
using System.Security.Claims;
using System.Text;
using System.Web;

namespace ControlePessoas.WebApi.Controllers
{
    [Route("api/[controller]/[action]")]
    public class AuthController : Controller
    {
        private readonly UserManager<Usuario> _userManager;
        private readonly SignInManager<Usuario> _signInManager;
        private readonly IConfiguration _configuration;



        public AuthController(UserManager<Usuario> userManager, SignInManager<Usuario> signInManager, IConfiguration configuration)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _configuration = configuration;
        }

        [HttpPost]
        public async Task<IActionResult> SignIn([FromBody] LoginModel model, CancellationToken cancellationToken)
        {
            try
            {
                if (model == null) return BadRequest("Dados de entrada inválidos!");
                if (String.IsNullOrEmpty(model.email)) return BadRequest("Email deve ser informado!");
                if (String.IsNullOrEmpty(model.password)) return BadRequest("Senha deve ser informada!");
                //Aqui pego o assinante do usuario se houver
                Usuario user = await _userManager.Users.Where(x => x.NormalizedEmail.Equals(model.email.ToUpper())).FirstOrDefaultAsync() ?? throw new Exception("Usuario inválido");
                //if (!user.EmailConfirmed)
                //{
                //    var newToken = await _userManager.GenerateEmailConfirmationTokenAsync(user);
                //    await SendConfirmationEmail(newToken, user);
                //    throw new Exception("Seu e-mail ainda não foi confirmado. Enviamos um novo link de confirmação para o seu e-mail.");
                //}

                var result = await _signInManager.PasswordSignInAsync(model.email, model.password, false, false);

                if (!result.Succeeded) return BadRequest("Insira uma senha ou email válido!");

                Usuario userDb = await _userManager.FindByEmailAsync(model.email);



                IList<string> rolename = await _userManager.GetRolesAsync(userDb);
                var token = GenerateToken(userDb, rolename.FirstOrDefault().ToString());


                AuthModel authModel = new AuthModel
                {
                    accessToken = token,
                    User = userDb,
                };
                return Ok(authModel);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }

        }

        [HttpPost]
        public async Task<IActionResult> LoginWithToken([FromBody] TokenRequestModel response)
        {
            if (string.IsNullOrEmpty(response.accessToken))
            {
                return BadRequest("Token inválido");
            }

            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.UTF8.GetBytes("superSecretKey@345"); // A mesma chave usada para gerar o token

            try
            {
                SecurityToken validatedToken;
                var claimsPrincipal = tokenHandler.ValidateToken(response.accessToken, new TokenValidationParameters
                {
                    ValidateIssuerSigningKey = true,
                    IssuerSigningKey = new SymmetricSecurityKey(key),
                    ValidateIssuer = false,
                    ValidateAudience = false,
                    ClockSkew = TimeSpan.Zero
                }, out validatedToken);
                // Verifique se o token está expirado
                if (validatedToken.ValidTo < DateTime.UtcNow)
                {
                    return BadRequest("Token expirado");
                }

                if (validatedToken is JwtSecurityToken jwtSecurityToken)
                {
                    string? emailClaim = jwtSecurityToken.Claims.FirstOrDefault(c => c.Type == "email")?.Value;

                    if (string.IsNullOrEmpty(emailClaim))
                    {
                        return BadRequest("Email não encontrado no token");
                    }

                    //var user = await _userManager.FindByEmailAsync(emailClaim);
                    Usuario user = await _userManager.Users.Where(x => x.NormalizedEmail.Equals(emailClaim.ToUpper())).FirstOrDefaultAsync() ?? throw new Exception("Usuario inválido");
                    if (user == null)
                    {
                        return BadRequest("Usuário não encontrado");
                    }

                    var rolename = await _userManager.GetRolesAsync(user);

                    var newToken = GenerateToken(user, rolename.FirstOrDefault()!.ToString());


                    AuthModel authModel = new AuthModel
                    {
                        accessToken = newToken,
                        User = user,
                    };
                    return Ok(authModel);
                }
                else
                {
                    return BadRequest("Token inválido");
                }
            }
            catch (Exception ex)
            {
                return BadRequest($"Falha na validação do token: {ex.Message}");
            }
        }

        [HttpPost]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordModel resetPasswordModel)
        {
            try
            {
                if (!ModelState.IsValid)
                    throw new Exception("Ocorreu um erro ao processar a requisição, por favor tente novamente em alguns minutos");
                Usuario? user = await _userManager.FindByIdAsync(resetPasswordModel.Id) ?? throw new Exception("Errro ao processar requisição");
                IdentityResult resetPassResult = await _userManager.ResetPasswordAsync(user, resetPasswordModel.Token, resetPasswordModel.Password);
                if (!resetPassResult.Succeeded)
                {
                    var messages = string.Join(", ", resetPassResult.Errors.Select(x => x.Code));
                    throw new Exception(messages.Contains("InvalidToken") ? "A recuperação de senha expirou" : messages);
                }
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        private string GenerateToken(Usuario user, string rolename)
        {
            JwtSecurityTokenHandler tokenHandler = new JwtSecurityTokenHandler();
            byte[] key = Encoding.ASCII.GetBytes("superSecretKey@345");
            List<Claim> claims = new List<Claim>
       {
           new Claim(ClaimTypes.Email, user.Email!),
           new Claim(ClaimTypes.Role, rolename)
       };

            SecurityTokenDescriptor tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.UtcNow.AddHours(2),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };
            SecurityToken token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }



        //[HttpPost]
        //public async Task<IActionResult> ForgotPassword([FromBody] string email)
        //{
        //    try
        //    {
        //        if (!ModelState.IsValid)
        //            throw new Exception("Ocorreu um erro ao processar a requisição, por favor tente novamente em alguns minutos");

        //        Usuario? user = await _userManager.FindByEmailAsync(email) ?? throw new Exception("O email informado não está vinculado a nenhum usuario existente");

        //        string token = await _userManager.GeneratePasswordResetTokenAsync(user);

        //        bool emailSend = await SendEmailResetPassword(token, user);
        //        if (emailSend)
        //            return Ok();
        //        else
        //            throw new Exception("Ocorreu um erro ao processar a requisição, por favor tente novamente em alguns minutos");
        //    }
        //    catch (Exception ex)
        //    {

        //        return BadRequest(ex.Message);
        //    }
        //}

        //private async Task<bool> SendEmailResetPassword(string token, Usuario user)
        //{
        //    try
        //    {

        //        var mailSender = new Mail(_mailSettings.Host, _mailSettings.Port, _mailSettings.Mail, _mailSettings.Password, false);

        //        BodyBuilder body = new BodyBuilder();
        //        var appBasePath = Directory.GetCurrentDirectory();
        //        //var path = Path.Combine(appBasePath, "Arquivos", "mailWelcomeSubscribe.html");
        //        var path = Path.Combine(appBasePath, "Utils/EmailTemplate", "mailForgotPassword.html");
        //        using (StreamReader SourceReader = System.IO.File.OpenText(path))
        //        {
        //            body.HtmlBody = SourceReader.ReadToEnd();
        //        }
        //        // #if DEBUG
        //        //                 var url = $"http://localhost:4200/reset-password?usr={HttpUtility.UrlEncode(user.Id)}&code={HttpUtility.UrlEncode(token)}";
        //        // #else
        //        var url = $"https://emaquinas.app.br/reset-password?usr={HttpUtility.UrlEncode(user.Id)}&code={HttpUtility.UrlEncode(token)}";
        //        // #endif
        //        body.HtmlBody = body.HtmlBody.Replace("{{url}}", url);
        //        //body.HtmlBody = body.HtmlBody.Replace("{{qtdUsuario}}", usuarioSenha);

        //        var mailModel = new MailModel
        //        {
        //            From = _mailSettings.Mail,
        //            To = user.Email!,
        //            Subject = "Recuperação de senha - E-Maquinas",
        //            Body = body,
        //            IsBodyHtml = true,
        //            Priority = MailPriority.Normal,
        //            DisplayName = user.FullName
        //        };

        //        bool isEmailSent = await mailSender.SendEmailAsync(mailModel);

        //        if (isEmailSent)
        //            return true;
        //        else
        //            return false;
        //    }
        //    catch (Exception ex)
        //    {
        //        throw new Exception(ex.Message);
        //    }
        //}


        //[HttpGet]
        //public async Task<IActionResult> ConfirmEmail(string token, string email)
        //{
        //    try
        //    {
        //        var user = await _userManager.FindByEmailAsync(email);
        //        if (user == null)
        //            return BadRequest("Erro ao processar o usuario, por favor entre em contato com o suporte.");
        //        if (!await _userManager.IsEmailConfirmedAsync(user))
        //        {
        //            IdentityResult result = await _userManager.ConfirmEmailAsync(user, token);
        //            if (result.Succeeded)
        //            {
        //                _ = Task.Run(() => { SendWelcomeEmail(user); });
        //            }
        //            else
        //            {
        //                return BadRequest("Ocorreu um erro ao confirmar o email ");
        //            }
        //        }
        //        return Ok(new ApiResponse
        //        {
        //            Success = true,
        //            Message = "Seu email foi confirmado com sucesso!"
        //        });
        //    }
        //    catch (Exception ex)
        //    {
        //        return BadRequest(ex.Message);
        //    }

        //}

        //private async Task SendWelcomeEmail(Usuario user)
        //{
        //    try
        //    {
        //        var mailSender = new Mail(_mailSettings.Host, _mailSettings.Port, _mailSettings.Mail, _mailSettings.Password, false);

        //        BodyBuilder body = new BodyBuilder();
        //        //var appBasePath = AppDomain.CurrentDomain.BaseDirectory;
        //        var appBasePath = Directory.GetCurrentDirectory();
        //        //var path = Path.Combine(appBasePath, "Arquivos", "mailWelcomeSubscribe.html");
        //        var path = Path.Combine(appBasePath, "Utils\\Templates", "mailWelcomeUser.html");
        //        using (StreamReader SourceReader = System.IO.File.OpenText(path))
        //        {
        //            body.HtmlBody = SourceReader.ReadToEnd();
        //        }

        //        body.HtmlBody = body.HtmlBody.Replace("{{site_official}}", _configuration["WebSite"]!);
        //        body.HtmlBody = body.HtmlBody.Replace("{{mail_support}}", _configuration["MailSupport"]!);
        //        body.HtmlBody = body.HtmlBody.Replace("{{nome}}", user.FullName);
        //        body.HtmlBody = body.HtmlBody.Replace("{{usuario}}", user.Email);

        //        var mailModel = new MailModel
        //        {
        //            From = _mailSettings.Mail,
        //            To = user.Email!,
        //            Subject = "Confirmação de email - E-Maquinas",
        //            Body = body,
        //            IsBodyHtml = true,
        //            Priority = MailPriority.Normal,
        //            DisplayName = user.FullName
        //        };
        //        await mailSender.SendEmailAsync(mailModel);
        //    }
        //    catch (Exception ex)
        //    {
        //        throw new Exception(ex.Message);
        //    }
        //}

        //private async Task SendConfirmationEmail(string token, Usuario user)
        //{
        //    try
        //    {
        //        var mailSender = new Mail(_mailSettings.Host, _mailSettings.Port, _mailSettings.Mail, _mailSettings.Password, false);

        //        BodyBuilder body = new BodyBuilder();
        //        //var appBasePath = AppDomain.CurrentDomain.BaseDirectory;
        //        var appBasePath = Directory.GetCurrentDirectory();
        //        //var path = Path.Combine(appBasePath, "Arquivos", "mailWelcomeSubscribe.html");
        //        var path = Path.Combine(appBasePath, "Utils/EmailTemplate", "mailConfirmationUser.html");
        //        using (StreamReader SourceReader = System.IO.File.OpenText(path))
        //        {
        //            body.HtmlBody = SourceReader.ReadToEnd();
        //        }

        //        // #if DEBUG
        //        //                var url = $"http://localhost:4200/confirm-email?usr={HttpUtility.UrlEncode(user.Email)}&tk={HttpUtility.UrlEncode(token)}";
        //        // #else
        //        var url = $"https://emaquinas.app.br//confirm-email?usr={HttpUtility.UrlEncode(user.Email)}&tk={HttpUtility.UrlEncode(token)}";
        //        // #endif
        //        body.HtmlBody = body.HtmlBody.Replace("{{url}}", url);
        //        //body.HtmlBody = body.HtmlBody.Replace("{{qtdUsuario}}", usuarioSenha);

        //        var mailModel = new MailModel
        //        {
        //            From = _mailSettings.Mail,
        //            Subject = "Confirmação de email - E-Maquinas",
        //            To = user.Email!,
        //            Body = body,
        //            IsBodyHtml = true,
        //            Priority = MailPriority.Normal,
        //            DisplayName = user.FullName
        //        };
        //        await mailSender.SendEmailAsync(mailModel);
        //    }
        //    catch (Exception ex)
        //    {
        //        throw new Exception(ex.Message);
        //    }
        //}
    }
}
