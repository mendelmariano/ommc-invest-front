import { createSelector, createFeatureSelector } from '@ngrx/store';
import { AppState } from './state';

// Feature selector for the app state
export const selectAppState = createFeatureSelector<AppState>('app');

// Selectors for app-level state
export const selectAppLoading = createSelector(
  selectAppState,
  (state) => state.app.loading
);

export const selectAppError = createSelector(
  selectAppState,
  (state) => state.app.error
);

export const selectAppDateRange = createSelector(
  selectAppState,
  (state) => state.app.dateRange
);

// Add more selectors as needed for other features