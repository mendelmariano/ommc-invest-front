import { Action } from '@ngrx/store';
import * as AppActions from './actions';
import { AppState } from './state';

// Initial state
export const initialState: AppState = {
  app: {
    loading: false,
    error: null,
    dateRange: {
      start: null,
      end: null,
    },
  },
};

// Reducer function
export function appReducer(state = initialState, action: Action): AppState {
  switch (action.type) {
    case AppActions.APP_LOAD:
      return {
        ...state,
        app: {
          ...state.app,
          loading: true,
          error: null,
        },
      };
    case AppActions.APP_LOAD_SUCCESS:
      return {
        ...state,
        app: {
          ...state.app,
          loading: false,
        },
      };
    case AppActions.APP_LOAD_FAILURE:
      return {
        ...state,
        app: {
          ...state.app,
          loading: false,
          error: (action as AppActions.AppLoadFailure).payload,
        },
      };
      case AppActions.setDateRange.type:
        const { start, end } = (action as ReturnType<typeof AppActions.setDateRange>).payload;
        return {
            ...state,
            app: {
                ...state.app,
                dateRange: { start, end },
            },
        };
    default:
      return state;
  }
}
