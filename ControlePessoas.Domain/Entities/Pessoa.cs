using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ControlePessoas.Domain.Entities
{
    public class Pessoa : BaseEntity
    {
        public required string PES_NOME { get; set; }
        public required string PES_CPF{ get; set; }
        public required DateTime PES_NASCIMENTO{ get; set; }
        public required string PES_EMAIL{ get; set; }
        public required string PES_CEP { get; set; }
    }
}
