using ControlePessoas.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Diagnostics;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ControlePessoas.Infra.Data.Interceptors
{
    public sealed class AuditableEntitiesInterceptor
        : SaveChangesInterceptor
    {
        public override ValueTask<InterceptionResult<int>> SavingChangesAsync(
            DbContextEventData eventData,
            InterceptionResult<int> result,
            CancellationToken cancellationToken = default)
        {
            DbContext? dbContext = eventData.Context;

            if (dbContext == null)
                return base.SavingChangesAsync(eventData, result, cancellationToken);


            IEnumerable<EntityEntry<IBaseEntity>> entries = dbContext.ChangeTracker.Entries<IBaseEntity>();

            foreach (EntityEntry<IBaseEntity> entityEntry in entries)
            {
                if (entityEntry.State == EntityState.Added)
                    entityEntry.Property(m => m.CreatedAt).CurrentValue = DateTime.Now;

                if (entityEntry.State == EntityState.Modified)
                {
                    entityEntry.Property(x => x.CreatedAt).IsModified = false;			//NAO MEXER NA PROPRIEDADE CreatedAt
                    entityEntry.Property(m => m.CreatedAt).CurrentValue = DateTime.Now;
                    //entityEntry.Property(m => m.CreatedAt).CurrentValue = entityEntry.Property(m => m.CreatedAt).OriginalValue;
                }

            }

            return base.SavingChangesAsync(eventData, result, cancellationToken);
        }

        //public AuditableEntitiesInterceptor()
        //{
        //}

    }
}

