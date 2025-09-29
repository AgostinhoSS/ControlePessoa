import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomLoadingService {
  private readonly _loading = new BehaviorSubject<boolean>(false);
  loading$ = this._loading.asObservable();

  private readonly _progress = new BehaviorSubject<number>(0);
  progress$ = this._progress.asObservable();

  show() {
    this._loading.next(true);
    this._progress.next(0);
  }

  setProgress(value: number) {
    this._progress.next(value);
  }

  hide() {
    this._loading.next(false);
    this._progress.next(0);
  }
}
