import { ScrollingModule } from '@angular/cdk/scrolling';
import { NgFor, NgIf, CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { DateAdapter, MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivatedRoute, Router } from '@angular/router';
import { FuseCardComponent } from '@fuse/components/card';
import { StatusEnumValues, StatusEnumUtils } from 'app/models/eNums/StatusEnum';
import { NgxCurrencyDirective } from 'ngx-currency';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { MatExpansionModule } from '@angular/material/expansion';
import { PessoaIndexComponent } from '../pessoa-index/pessoa-index.component';
import { Pessoa } from 'app/models/entities/Pessoa';
import { MatDrawerToggleResult } from '@angular/material/sidenav';
import { PessoaService } from 'app/modules/services/pessoa.service';
import { maskConfig } from 'app/core/constants/constants';

@Component({
  selector: 'app-pessoa-details',
  standalone: true,
  imports: [
    NgIf,
    CommonModule,
    MatIconModule,
    MatTooltipModule,
    MatSlideToggleModule,
    MatSnackBarModule,
    ScrollingModule,
    NgxMaskDirective,
    FormsModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    NgxMaskDirective,
    NgxMaskPipe,
    MatOptionModule,
    MatButtonModule,
    MatTableModule,
    MatCardModule,
    MatDividerModule,
    MatCheckboxModule,
    NgxCurrencyDirective,
    MatExpansionModule],
  providers: [provideNgxMask(maskConfig)],
  templateUrl: './pessoa-details.component.html'
})
export class PessoaDetailsComponent implements OnInit {
  PessoaForm: UntypedFormGroup;
  newPessoa: Pessoa;
  PessoaUpdate: Pessoa;
  updateItem: boolean = false;
  isCadastro: boolean = false;

  @ViewChild('inputData') inputdataRef: ElementRef;
  listStatus: StatusEnumValues[] = StatusEnumUtils.Values;
  constructor(
    private _formBuilder: UntypedFormBuilder,
    private snackBar: MatSnackBar,
    private _PessoaService: PessoaService,
    private _PessoaIndexComponent: PessoaIndexComponent,
    private _adapter: DateAdapter<any>,
    private _changeDetectorRef: ChangeDetectorRef,
    private _activatedRoute: ActivatedRoute,
    private _router: Router,
  ) {
    this._adapter.setLocale('pt-BR');
  }


  ngOnInit(): void {
    //Itens Resolve
    if (this._router.url.includes('new-item'))
      this.isCadastro = true;
    else {
      this.updateItem = true;
      this.PessoaUpdate = this._activatedRoute.snapshot.data['dataResolved'].Pessoa;
    }

    this.PessoaForm = this._formBuilder.group({
      PES_NOME: [this.PessoaUpdate?.PES_NOME ?? "", [Validators.required]],
      PES_CPF: [this.PessoaUpdate?.PES_CPF ?? "", [Validators.required]],
      PES_NASCIMENTO: [this.PessoaUpdate?.PES_NASCIMENTO ?? "", [Validators.required]],
      PES_EMAIL: [this.PessoaUpdate?.PES_EMAIL ?? "", [Validators.required]],
      PES_CEP: [this.PessoaUpdate?.PES_CEP ?? "", [Validators.required]],
    });

    this._PessoaIndexComponent.matDrawer.open();
    //Ao apertar o botão de fechar(ESC), chama o método close
    this._PessoaIndexComponent.matDrawer.closedStart.subscribe(() => {
      this.close();
    });
  }

  addOrUpdate() {
    if (this.PessoaForm.invalid) {
      this.snackBar.open('Formulário Inválido!', 'X', {
        duration: 5000,
        panelClass: ['mat-toolbar', 'mat-warn'],
      });
      return;
    }
    const Pessoa: Pessoa = this.PessoaForm.getRawValue();

    if (this.updateItem) {
      this.update(Pessoa);
    } else {
      this.add(Pessoa);
    }
  }


  add(model: Pessoa) {
    this._PessoaService.Add(model).subscribe({
      next: (Pessoa: Pessoa) => {
        this.close();
        this.snackBar.open("Pessoa salva com sucesso.", 'X', {
          duration: 5000,
          panelClass: ['mat-toolbar', 'mat-succes'],
        });
      },
      error: (error) => {
        this.snackBar.open(error.error, 'X', {
          duration: 5000,
          panelClass: ['mat-toolbar', 'mat-warn'],
        });
      }
    })
  }


  close() {
    this._PessoaIndexComponent.matDrawer.close();
    if (this.isCadastro)
      this._router.navigate(['../'], { relativeTo: this._activatedRoute });
    else
      this._router.navigate(['../../'], { relativeTo: this._activatedRoute });
  }

  closeDrawer(): Promise<MatDrawerToggleResult> {
    return this._PessoaIndexComponent.matDrawer.close();
  }

  update(model: Pessoa) {
    this.PessoaUpdate.PES_NOME = model.PES_NOME;
    this.PessoaUpdate.PES_CPF = model.PES_CPF;
    this.PessoaUpdate.PES_NASCIMENTO = model.PES_NASCIMENTO;
    this.PessoaUpdate.PES_EMAIL = model.PES_EMAIL;
    this.PessoaUpdate.PES_CEP = model.PES_CEP;

    this._PessoaService.Update(this.PessoaUpdate).subscribe({
      next: (Pessoa: Pessoa) => {
        this.close();
        this.snackBar.open("Pessoa salva com sucesso.", 'X', {
          duration: 5000,
          panelClass: ['mat-toolbar', 'mat-succes'],
        });
      },
      error: (error) => {
        this.snackBar.open(error.error, 'X', {
          duration: 5000,
          panelClass: ['mat-toolbar', 'mat-warn'],
        });
      }
    })
  }
}
