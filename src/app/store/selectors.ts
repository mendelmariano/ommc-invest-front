import { createSelector, createFeatureSelector } from '@ngrx/store';
import { AppState } from './state';

// Feature selector for the app state
export const selectAppState = createFeatureSelector<AppState>('app');

// Selectors for app-level state
export const selectAppLoading = createSelector(
  selectAppState,
  (state) => state.app.loading,
);

export const selectAppError = createSelector(
  selectAppState,
  (state) => state.app.error,
);

export const selectAppDateRange = createSelector(
  selectAppState,
  (state) => state.app.dateRange,
);

export const selectAppReceitas = createSelector(
  selectAppState,
  (state) => state.app.receitas,
);

export const selectAppDespesas = createSelector(
  selectAppState,
  (state) => state.app.despesas,
);

export const selectAppPatrimonios = createSelector(
  selectAppState,
  (state) => state.app.patrimonios,
);

export const selectAppPatrimoniosPorMes = createSelector(
  selectAppState,
  (state) => state.app.patrimoniosPorMes,
);

export const selectAppPatrimonioTotalPorMes = createSelector(
  selectAppState,
  (state) => state.app.patrimonioTotalPorMes,
);

export const selectAppHistoricoPatrimonio = createSelector(
  selectAppState,
  (state) => state.app.historicoPatrimonio,
);

export const selectAppCategorias = createSelector(
  selectAppState,
  (state) => state.app.categorias,
);

export const selectAppMediaAnualDeReceitas = createSelector(
  selectAppState,
  (state) => state.app.mediaAnualDeReceitas,
);

export const selectAppReceitasMensais = createSelector(
  selectAppState,
  (state) => state.app.receitasMensais,
);
