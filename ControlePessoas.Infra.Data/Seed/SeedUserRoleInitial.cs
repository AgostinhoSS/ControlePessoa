using ControlePessoas.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ControlePessoas.Infra.Data.Seed
{
    public class SeedUserRoleInitial// : ISeedUserRoleInitial
    {
        private UserManager<Usuario> _userManager;
        private RoleManager<IdentityRole> _roleManager;
        public SeedUserRoleInitial(UserManager<Domain.Entities.Usuario> userManager, RoleManager<IdentityRole> roleManager)
        {
            _userManager = userManager;
            _roleManager = roleManager;
        }

        //CRIANDO AS ROLES(PERFIS DE USUARIOS)
        public async Task SeedRolesAsync()
        {
            if (!await _roleManager.RoleExistsAsync("Admin"))
            {
                IdentityRole role = new IdentityRole();
                role.Name = "Admin";
                role.NormalizedName = "ADMIN";
                role.ConcurrencyStamp = Guid.NewGuid().ToString();

                IdentityResult roleResult = await _roleManager.CreateAsync(role);
            }
            if (!await _roleManager.RoleExistsAsync("Pessoa"))
            {
                IdentityRole role = new IdentityRole();
                role.Name = "Pessoa";
                role.NormalizedName = "PESSOA";
                role.ConcurrencyStamp = Guid.NewGuid().ToString();

                IdentityResult roleResult = await _roleManager.CreateAsync(role);
            }
        }

        //Adicionando Primeiros Perfis e Usuarios
        public async Task SeedUsersAsync()
        {
            if (await _userManager.FindByEmailAsync("admin@controlepessoas.com.br") is null)
            {
                //IdentityUser user = new IdentityUser();
                Usuario user = new Usuario();
                user.UserName = "admin@controlepessoas.com.br";
                user.Email = "admin@controlepessoas.com.br";
                user.NormalizedUserName = "ADMIN@CONTROLEPESSOAS.COM.BR";
                user.NormalizedEmail = "ADMIN@CONTROLEPESSOAS.COM.BR";
                user.EmailConfirmed = true;
                user.LockoutEnabled = false;
                user.SecurityStamp = Guid.NewGuid().ToString();
                user.FullName = "Admin Controle Pessoas";
                user.Avatar = "";


                IdentityResult result = await _userManager.CreateAsync(user, "ControlePessoas@2002");

                if (result.Succeeded)
                {
                    await _userManager.AddToRoleAsync(user, "Admin");
                }

            }
        }
    }

}
