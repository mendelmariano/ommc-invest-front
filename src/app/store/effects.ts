import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import * as AppActions from './actions';
// Import services as needed
// import { SomeService } from '../core/services/some.service';

@Injectable()
export class AppEffects {
  // Example effect
  loadApp$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.APP_LOAD),
      mergeMap(() =>
        // Call some service here, e.g., this.someService.loadData()
        of({}).pipe(
          map(() => new AppActions.AppLoadSuccess({})),
          catchError((error) => of(new AppActions.AppLoadFailure(error)))
        )
      )
    )
  );

  constructor(
    private actions$: Actions
    // private someService: SomeService
  ) {}
}