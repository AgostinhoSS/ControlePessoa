using ControlePessoas.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;

namespace ControlePessoas.Domain.Interfaces
{
    public interface IBaseRepository<TEntity> where TEntity : BaseEntity
    {
        Task BeginTransactionAsync();
        Task CommitTransactionAsync();
        Task RollbackTransactionAsync();
        Task ExecuteInTransactionAsync(Action action);

        IQueryable<TEntity> SelectByCondition(Expression<Func<TEntity, bool>> expression);

        //Task <IList<TEntity>> SelectAsync();

        Task<IList<TEntity>> SelectAsync(params Expression<Func<TEntity, object>>[] includes);
        //IQueryable<TEntity> SelectAsync();
        IQueryable<TEntity> SelectContext();
        Task<TEntity> SelectAsync(Guid id);

        Task SaveAsync(TEntity obj);

        Task InsertAsync(TEntity obj);

        Task UpdateAsync(TEntity obj);
        Task UpdateRangeAsync(IList<TEntity> obj);

        Task DeleteAsync(Guid id);
        Task InsertRangeAsync(IList<TEntity> obj);
        Task DeleteRangeAsync(IList<TEntity> obj);
        Task DisposeAsync();
    }
}
