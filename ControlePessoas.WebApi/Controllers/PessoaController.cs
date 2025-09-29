using ControlePessoas.Domain.Entities;
using ControlePessoas.Domain.Interfaces;
using ControlePessoas.WebApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Text;

namespace ControlePessoas.WebApi.Controllers
{
    [Route("api/[controller]/[action]")]
    public class PessoaController : Controller
    {
        private readonly IBaseRepository<Pessoa> _repPessoa;
        public PessoaController(IBaseRepository<Pessoa> repPessoa)
        {
            _repPessoa = repPessoa;
        }

        #region FUNÇÕES DE APOIO
        [HttpGet]
        public async Task<IActionResult> Get(Guid id)
        {
            try
            {
                Pessoa item = await _repPessoa.SelectContext().AsNoTracking()
                                                    .FirstOrDefaultAsync() ?? throw new Exception("Item solicitado não identificado");
                return Ok(item);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }

        }
        #region GET ALL
        [HttpGet()]
        public async Task<IActionResult> GetAll()
        {
            List<Pessoa> listaPessoa = await _repPessoa.SelectContext().AsNoTracking()
                                                             .OrderBy(x => x.PES_NOME)
                                                            .ToListAsync();
            return Ok(listaPessoa);
        }

        [HttpGet]
        public async Task<IActionResult> GetAllPaginated(Guid idAssinante, int page = 1, int pageSize = 10, string filtro = "")
        {
            try
            {
                int offset = (page - 1) * pageSize;

                IQueryable<Pessoa> query = _repPessoa.SelectContext().AsNoTracking()
                                                          .OrderBy(x => x.PES_NOME);
                if (!string.IsNullOrEmpty(filtro))
                    query = query.Where(x => x.PES_NOME.Contains(filtro) || x.PES_NOME.Contains(filtro));

                IList<Pessoa> listPessoas = query.Skip(offset).Take(pageSize).ToList();

                int totalCount = await query.CountAsync();
                PaginatedResponse<Pessoa> paginatedResponse = new PaginatedResponse<Pessoa>
                {
                    TotalCount = totalCount,
                    Page = page,
                    PageSize = pageSize,
                    Data = listPessoas
                };
                return Ok(paginatedResponse);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        #endregion

        #endregion

        #region FUNÇÕES CRUD   
        [HttpPost]
        public async Task<IActionResult> Add([FromBody] Pessoa model, CancellationToken cancellationToken)
        {
            try
            {
                StringBuilder erro = new StringBuilder();
                if (!ModelState.IsValid)
                {
                    throw new Exception("Falha ao Salvar Dados.");
                }

                Pessoa? Pessoa = await _repPessoa.SelectContext()
                                                    .Where(m => !string.IsNullOrEmpty(m.PES_NOME)
                                                            && m.PES_NOME.Equals(model.PES_NOME))
                                                    .FirstOrDefaultAsync();
                if (Pessoa is not null)
                    throw new Exception("O Pessoa " + Pessoa.PES_NOME + " já está cadastrado com esse CPF");

                await _repPessoa.SaveAsync(model);

                return Ok(model);
            }
            catch (Exception ex)
            {
                // Excluir Pessoa caso seja cadastrado com erro
                if (model is not null)
                {
                    Pessoa PessoaExcluir = await _repPessoa.SelectContext().Where(x => x.PES_NOME == model.PES_NOME).FirstOrDefaultAsync();
                    if (PessoaExcluir is not null)
                        await _repPessoa.DeleteAsync(PessoaExcluir.Id);
                }
                return BadRequest(ex);
            }
        }

        [HttpPut]
        public async Task<IActionResult> Update([FromBody] Pessoa model, CancellationToken cancellationToken)
        {
            try
            {
                StringBuilder erro = new StringBuilder();
                if (!ModelState.IsValid)
                {
                    throw new Exception("Falha ao Salvar Dados.\n" + ModelState.Values);
                }

                Pessoa? Pessoa = await _repPessoa.SelectContext()
                                                     .Where(m => !string.IsNullOrEmpty(m.PES_NOME)
                                                            && m.PES_NOME.Equals(model.PES_NOME)
                                                            && m.Id != model.Id)
                                                    .FirstOrDefaultAsync();
                if (Pessoa is not null)
                {
                    throw new Exception("O Pessoa " + Pessoa.PES_NOME + " já está cadastrado com esse CPF");
                }

                await _repPessoa.UpdateAsync(model);


                return Ok(model);
            }
            catch (Exception ex)
            {
                return BadRequest(ex);
            }
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            try
            {
                // bool possuiProjeto= await _repProjeto.SelectContext().Where(m => m.PRO_IDPessoa == id).AnyAsync();
                // if (possuiProjeto)
                //     throw new Exception("O Pessoa não pode ser excluido pois possui projetos criados");
                await _repPessoa.DeleteAsync(id);

                return Ok(new ApiResponse
                {
                    Success = true,
                    Message = "Pessoa Apagado !!"
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        #endregion
    }
}
