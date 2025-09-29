export interface ColumnDefinition {
    columnDef: string;                    
    header: string;                      
    cell: string | ((element: any) => any);  
    flex?: string;
    type?:  'text' | 'date' | 'subtitle';
    dateFormat?: string;
}
