using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Numerics;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Identity;

namespace ControlePessoas.Domain.Entities
{
    public class Usuario : IdentityUser
    {
        public string FullName { get; set; }
        public string Avatar { get; set; }

        [NotMapped]
        public Pessoa? Pessoa { get; set; } = null;

        [NotMapped]
        public string role { get; set; } = string.Empty;
        [NotMapped]
        public string newPassword { get; set; } = string.Empty;

    }
}
