import { CommonModule, DatePipe, NgIf } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { RouterLink } from '@angular/router';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { DataTableComponent } from 'app/modules/widgets/data-table/data-table.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchInputComponent } from 'app/modules/widgets/search-input/search-input.component';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TextFieldModule } from '@angular/cdk/text-field';
import { MatPseudoCheckboxModule, MatRippleModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { LabelCadComponent } from 'app/modules/widgets/label-cad/label-cad.component';
import { SnackBarComponent } from 'app/modules/widgets/snack-bar/snack-bar.component';
import { MatSnackBarAction, MatSnackBarActions, MatSnackBarLabel, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { DynamicFormComponent } from 'app/modules/widgets/dynamic-form/dynamic-form.component';
import { LabelListComponent } from 'app/modules/widgets/label-list/label-list.component';
import { DynamicSearchComponent } from 'app/modules/widgets/dynamic-search/dynamic-search.component';
import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';
import { MatTabsModule } from '@angular/material/tabs';
import { GroupTableComponent } from 'app/modules/widgets/group-table/group-table.component';
import { MatStepperModule } from '@angular/material/stepper';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSortModule } from '@angular/material/sort';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RealFormatPipe } from 'app/utils/pipes/real-format.pipe';

export const SHARED_IMPORTS = [
    CommonModule,
    NgIf,
    MatCardModule,
    MatDividerModule,
    RouterLink,
    MatPaginator,
    FormsModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatFormFieldModule,
    TextFieldModule,
    MatPseudoCheckboxModule,
    MatInputModule,
    MatDialogModule,
    MatMenuModule,
    MatAutocompleteModule,
    MatSnackBarModule,
    MatSnackBarLabel,
    MatSnackBarAction,
    MatSnackBarActions,
    MatCheckboxModule,
    MatTabsModule,
    MatStepperModule,
    DatePipe,
    MatProgressBarModule,
    MatRippleModule,
    MatSortModule,
    MatPaginatorModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    LabelListComponent,
    NgxMaskDirective,
    NgxMaskPipe,
    RealFormatPipe,
    MatTableModule
];

export const OWN_COMPONENTS = [
    DataTableComponent,
    SearchInputComponent,
    LabelCadComponent,
    SnackBarComponent,
    DynamicFormComponent,
    LabelListComponent,
    DynamicSearchComponent,
    GroupTableComponent
];
