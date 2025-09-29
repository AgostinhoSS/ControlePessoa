import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { FormControl } from '@angular/forms';
import { CustomLoadingService } from './custom-loading.service';

@Injectable()
export class TableFilterService<T> {
  public fullDataSource: T[] = [];
  private readonly filteredDataSourceSubject = new BehaviorSubject<T[]>([]);
  filteredDataSource$ = this.filteredDataSourceSubject.asObservable();

  havePagination: boolean = true;
  length: number = 0;
  pageIndex: number = 0;
  pageSize: number = 10;
  searchInput = new FormControl('');

  private columnFilters: { [column: string]: any } = {};

  constructor(private readonly customLoadingService: CustomLoadingService) {}

  setData(data: T[]): void {
    this.fullDataSource = data;
    this.length = data.length;
    this.filterData();
  }

  applyColumnFilter(column: string, filterValue: any): void {
    this.columnFilters[column] = filterValue;
    this.filterData();
  }

  clearFilter(field: string)
  {
    delete this.columnFilters[field];
    this.filterData();
  }

  private filterData(): void {
    console.log(this.fullDataSource);
    console.log(this.columnFilters);
    let filteredData = [...this.fullDataSource];
    for (const col in this.columnFilters) {
      const filterVal = this.columnFilters[col];
      if (filterVal != null && filterVal !== '') {
        filteredData = filteredData.filter(item => item[col] === filterVal);
      } 
    }
    const globalFilter = this.searchInput.value;
    if (globalFilter) {
      const lowerCaseFilter = globalFilter.trim().toLowerCase();
      filteredData = filteredData.filter(item =>
        Object.values(item).some(value =>
          String(value).toLowerCase().includes(lowerCaseFilter)
        )
      );
    }
    
    if(this.havePagination)
    {
      const startIndex = this.pageIndex * this.pageSize;
      const paginatedData = filteredData.slice(startIndex, startIndex + this.pageSize);
      this.filteredDataSourceSubject.next(paginatedData);
    } else {
      this.filteredDataSourceSubject.next(filteredData);
    }
  }

  filterAllColumnsLike(filterVal: string, columns: string[]): void {
    const term = filterVal?.trim().toLowerCase();

    if (!term) {
      this.pageIndex = 0;
      this.length = this.fullDataSource.length;
      const start = 0;
      const end   = this.pageSize;
      
      if(this.havePagination)
      {
        this.filteredDataSourceSubject.next(
          this.fullDataSource.slice(start, end)
        );
        return;
      } else {
        this.filteredDataSourceSubject.next(this.fullDataSource);
        return;
      }
    }

    const filtered = this.fullDataSource.filter(item =>
      columns.some(col => {
        const cell = item[col];
        return cell != null
            && String(cell).toLowerCase().includes(term);
      })
    );

    this.length = filtered.length;
    if(this.havePagination)
    {
      const startIdx = this.pageIndex * this.pageSize;
      const endIdx   = startIdx + this.pageSize;
      this.filteredDataSourceSubject.next(
        filtered.slice(startIdx, endIdx)
      );
    } else {
      this.filteredDataSourceSubject.next(filtered);
    }
  }

  applyFilter(filterValue: string): void {
    this.filterData();
  }

  updatePagination(pageIndex: number, pageSize: number): void {
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;
    this.filterData();
  }
}
