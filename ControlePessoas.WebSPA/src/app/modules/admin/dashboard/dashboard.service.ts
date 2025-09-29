import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { tap } from "lodash";
import { BehaviorSubject, Observable } from "rxjs";

@Injectable({providedIn: 'root'})
export class DashboardService
{
    private _data: BehaviorSubject<any> = new BehaviorSubject(null);

    /**
     * Constructor
     */
    constructor(private _httpClient: HttpClient)
    {
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Accessors
    // -----------------------------------------------------------------------------------------------------

    /**
     * Getter for data
     */
    get data$(): Observable<any>
    {
        return this._data.asObservable();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Get data
     */
    // getData(): Observable<any>
    // {
    //     return this._httpClient.get('api/dashboards/project').pipe(
    //         tap((response: any) =>
    //         {
    //             this._data.next(response);
    //         }),
    //     );
    // }
}
