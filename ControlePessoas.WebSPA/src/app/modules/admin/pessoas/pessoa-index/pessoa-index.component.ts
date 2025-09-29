import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule, MatPaginatorIntl, PageEvent } from '@angular/material/paginator';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Title } from '@angular/platform-browser';
import { RouterOutlet, RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FuseConfirmationService } from '@fuse/services/confirmation';
import { ApiResponse } from 'app/models/DTOs/ApiResponse';
import { PaginatedResponse } from 'app/models/DTOs/PaginatedResponse';
import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { MatDrawer, MatSidenavModule } from '@angular/material/sidenav';
import { Pessoa } from 'app/models/entities/Pessoa';
import { PessoaService } from 'app/modules/services/pessoa.service';

@Component({
  selector: 'app-pessoa-index',
  standalone: true,
  imports: [
    MatSidenavModule,
    RouterOutlet,
    RouterLink,
    NgxMaskDirective,
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatInputModule,
    MatSortModule,
    MatButtonModule,
    MatMenuModule,
    MatIconModule,
    MatTooltipModule,
    MatSnackBarModule,
    NgxMaskPipe,
    MatTabsModule,
    MatTableModule,
    MatPaginatorModule,
  ],
  templateUrl: './pessoa-index.component.html'
})
export class PessoaIndexComponent implements OnInit {
  private _unsubscribeAll: Subject<any> = new Subject();
  // TABELA
  displayedColumns: string[] = [
    'PES_NOME',
    'PES_CPF',
    'PES_NASCIMENTO',
    'PES_EMAIL',
    'PES_CEP',
    'Actions',
  ];
  dataSource: MatTableDataSource<Pessoa>;
  //PAGINATE e ITENS
  page: number = 1;
  pageSize: number = 10;
  totalCount: number = 0;
  //PESQUISA
  PessoaList: Pessoa[];
  searchInput: FormControl = new FormControl('');
  nenhumDadoEncontrado: boolean;
  // listStatusPessoaEnum: StatusPessoaEnumValues[] = StatusPessoaEnumHelper.Values;

  @ViewChild('matDrawer', { static: true }) matDrawer: MatDrawer;
  @ViewChild(MatSort, { static: true }) sort!: MatSort;

  drawerMode: 'side' | 'over';

  constructor(
      private _router: Router,
      private _PessoaService: PessoaService,
      private _fuseConfirmationService: FuseConfirmationService,
      private _changeDetectorRef: ChangeDetectorRef,
      private _paginatorIntl: MatPaginatorIntl,
      private snackBar: MatSnackBar,
      private _activatedRoute: ActivatedRoute,
      private titleService: Title
  ) {
      //#region definição do titulo da pagina
      this.titleService.setTitle('Pessoas');
      //#endregion

      //#region Funçao de filtro automatico
      this.searchInput.valueChanges
          .pipe(debounceTime(600), distinctUntilChanged())
          .subscribe((newValue) => {
              this.filtrar(newValue);
          });
      //#endregion
  }

  ngOnInit(): void {
      //Itens Resolve
      const Pessoas = this._activatedRoute.snapshot.data['dataResolved'].Pessoas;

      this.totalCount = Pessoas.TotalCount;
      this.page = Pessoas.Page;
      this.pageSize = Pessoas.PageSize;
      this.PessoaList = Pessoas.Data;
      this.dataSource = new MatTableDataSource(Pessoas.Data);
      this.dataSource.sort = this.sort;
      this._changeDetectorRef.markForCheck();
      //Config Paginator
      this.configPaginator();
  }

  onBackdropClicked(): void {
      // Go back to the list
      this._router.navigate(['./'], { relativeTo: this._activatedRoute });

      // Mark for check
      this._changeDetectorRef.markForCheck();
      this.filtrar(this.searchInput.value);
  }

  filtrar(value: string = '') {
      this._PessoaService.GetAllPaginated(this.page, this.pageSize, value)
          .subscribe((response: PaginatedResponse<Pessoa>) => {
              if (response.Data.length <= 0 && value != null) {
                  this.nenhumDadoEncontrado = true;
              }
              this.totalCount = response.TotalCount;
              this.page = response.Page;
              this.pageSize = response.PageSize;
              this.PessoaList = response.Data;
              this.dataSource = new MatTableDataSource();
              this.dataSource = new MatTableDataSource(response.Data);
              this.dataSource.sort = this.sort;
              this._changeDetectorRef.markForCheck();
          });
  }

  onPageChange(event: PageEvent) {
      this.page = event.pageIndex + 1;
      this.pageSize = event.pageSize;
      this.filtrar(this.searchInput.value);
  }

  abrir(item: Pessoa) {
      this._router.navigate(['details', item.Id], { relativeTo: this._activatedRoute });
  }
  abrirNew() {
      this._router.navigate(['new-item'], { relativeTo: this._activatedRoute });
  }

  atualizarLista() {
      this.filtrar();
  }

  delete(item: Pessoa) {
      const confirmation = this._fuseConfirmationService.open({
          title: 'Excluir',
          message: `Deseja realmente apagar o Pessoa ?`,
          icon: {
              show: true,
              name: 'heroicons_outline:exclamation-triangle',
              color: 'warn',
          },
          actions: {
              cancel: {
                  label: 'Cancelar',
              },
              confirm: {
                  label: 'Excluir',
              },
          },
          dismissible: true,
      });
      confirmation.afterClosed().subscribe((result) => {
          if (result == 'confirmed') {
              this._PessoaService.Delete(item.Id).subscribe({
                  next: (response: ApiResponse) => {
                      this.filtrar(this.searchInput.value);
                      this.snackBar.open(response.Message, 'X', {
                          duration: 5000,
                          panelClass: ['mat-toolbar', 'primary'],
                      });
                  },
                  error: (error) => {
                      const err = error.error;
                      this._fuseConfirmationService.open({
                          title: 'Informação',
                          message: err,
                          icon: {
                              show: true,
                              name: 'heroicons_outline:x-mark',
                              color: 'warning',
                          },
                          actions: {
                              cancel: {
                                  show: false,
                              },
                              confirm: {
                                  label: 'Concluir',
                                  color: 'primary',
                              },
                          },
                          dismissible: true,
                      });
                  },
              });
          } else {
              confirmation.close();
          }
      });
  }

  //#region CONFIGURAÇÃO DO PAGINATE
  configPaginator() {
      this._paginatorIntl.itemsPerPageLabel = 'Itens por página';
      this._paginatorIntl.nextPageLabel = 'Próxima';
      this._paginatorIntl.previousPageLabel = 'Anterior';
      this._paginatorIntl.firstPageLabel = 'Primeira Página';
      this._paginatorIntl.lastPageLabel = 'Última Página';
      this._paginatorIntl.getRangeLabel = this.getRangeLabel;
  }

  getRangeLabel(page: number, pageSize: number, length: number): string {
      if (length === 0 || pageSize === 0) {
          return `Nenhum dado`;
      }

      const startIndex = page * pageSize + 1;
      const endIndex = Math.min(startIndex + pageSize - 1, length);

      return `${startIndex} a ${endIndex} de ${length}`;
  }
  //#endregion
}
