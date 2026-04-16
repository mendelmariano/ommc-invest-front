import { Action, createAction } from '@ngrx/store';

// Define action types
export const APP_LOAD = '[App] Load';
export const APP_LOAD_SUCCESS = '[App] Load Success';
export const APP_LOAD_FAILURE = '[App] Load Failure';

// Action creators
export class AppLoad implements Action {
  readonly type = APP_LOAD;
}

export class AppLoadSuccess implements Action {
  readonly type = APP_LOAD_SUCCESS;
  constructor(public payload: any) {}
}

export class AppLoadFailure implements Action {
  readonly type = APP_LOAD_FAILURE;
  constructor(public payload: any) {}
}

export const setDateRange = createAction(
  '[App] Set Date Range',
  (payload: { start: Date; end: Date }) => ({ payload })
);

// Union type for all actions
export type AppActions = AppLoad | AppLoadSuccess | AppLoadFailure ;