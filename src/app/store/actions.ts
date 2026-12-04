import { Action, createAction } from '@ngrx/store';
import {
  CategoryDTO,
  MonthlyPatrimonyTotalDTO,
  MovementDTO,
  PatrimonyDTO,
  ReceitaMensalDTO,
} from '../core/models/api.models';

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
  (payload: { start: Date; end: Date }) => ({ payload }),
);

export const buscarReceitasMes = createAction(
  '[App] Buscar Receitas Mes',
  (payload: { start: Date; end: Date; page?: number; size?: number }) => ({
    payload,
  }),
);

export const buscarDespesasMes = createAction(
  '[App] Buscar Despesas Mes',
  (payload: { start: Date; end: Date; page?: number; size?: number }) => ({
    payload,
  }),
);

export const buscarReceitasMesSuccess = createAction(
  '[App] Buscar Receitas Mes Success',
  (payload: { receitas: MovementDTO[] }) => ({ payload }),
);

export const buscarDespesasMesSuccess = createAction(
  '[App] Buscar Despesas Mes Success',
  (payload: { despesas: MovementDTO[] }) => ({ payload }),
);

export const buscarReceitasMesFailure = createAction(
  '[App] Buscar Receitas Mes Failure',
  (payload: { error: any }) => ({ payload }),
);

export const buscarDespesasMesFailure = createAction(
  '[App] Buscar Despesas Mes Failure',
  (payload: { error: any }) => ({ payload }),
);

export const buscarPatrimonios = createAction(
  '[App] Buscar Patrimonios',
  (payload: {
    page?: number;
    size?: number;
    userId?: string;
    year?: number;
    month?: number;
  }) => ({ payload }),
);

export const buscarHistoricoPatrimonio = createAction(
  '[App] Buscar Historico Patrimonio',
  (payload: {
    page?: number;
    size?: number;
    userId?: string;
    year?: number;
    month?: number;
  }) => ({ payload }),
);
export const buscarHistoricoPatrimonioSuccess = createAction(
  '[App] Buscar Historico Patrimonio Success',
  (payload: {
    patrimonios: { patrimonios: PatrimonyDTO[]; mesReferencia: number }[];
  }) => ({ payload }),
);

export const buscarPatrimoniosPorMes = createAction(
  '[App] Buscar Patrimonios Por Mes',
  (payload: { userId: string }) => ({ payload }),
);
export const buscarPatrimoniosPorMesSuccess = createAction(
  '[App] Buscar Patrimonios Por Mes Success',
  (payload: { patrimonios: MonthlyPatrimonyTotalDTO[] }) => ({ payload }),
);
export const buscarPatrimoniosPorMesFailure = createAction(
  '[App] Buscar Patrimonios Por Mes Failure',
  (payload: { error: unknown }) => ({ payload }),
);

export const buscarCategorias = createAction(
  '[App] Buscar Categorias',
  (payload: {
    page?: number;
    size?: number;
    userId: string;
    year?: number;
    month?: number;
  }) => ({ payload }),
);
export const buscarCategoriasSuccess = createAction(
  '[App] Buscar Categorias Success',
  (payload: { categorias: CategoryDTO[] }) => ({ payload }),
);
export const buscarCategoriasFailure = createAction(
  '[App] Buscar Categorias Failure',
  (payload: { error: unknown }) => ({ payload }),
);

export const buscarPatrimoniosForUser = createAction(
  '[App] Buscar Patrimonios Por Usuario',
  (payload: {
    page?: number;
    size?: number;
    userId: string;
    year?: number;
    month?: number;
  }) => ({ payload }),
);
export const buscarPatrimoniosSuccess = createAction(
  '[App] Buscar Patrimonios Success',
  (payload: { patrimonios: PatrimonyDTO[] }) => ({ payload }),
);

export const buscarPatrimoniosFailure = createAction(
  '[App] Buscar Patrimonios Failure',
  (payload: { error: unknown }) => ({ payload }),
);

export const buscarTotalPatrimoniosPorMes = createAction(
  '[App] Buscar Total Patrimonios Por Mes',
  (payload: { userId: string; year: number; month: number }) => ({ payload }),
);
export const buscarTotalPatrimoniosPorMesSuccess = createAction(
  '[App] Buscar Total Patrimonios Por Mes Success',
  (payload: { patrimonios: number }) => ({ payload }),
);
export const buscarTotalPatrimoniosPorMesFailure = createAction(
  '[App] Buscar Total Patrimonios Por Mes Failure',
  (payload: { error: unknown }) => ({ payload }),
);

export const buscarMediaAnualDeReceitas = createAction(
  '[App] Buscar Media Anual De Receitas',
  (payload: { userId: string; year: number }) => ({ payload }),
);
export const buscarMediaAnualDeReceitasSuccess = createAction(
  '[App] Buscar Media Anual De Receitas Success',
  (payload: { media: number }) => ({ payload }),
);
export const buscarMediaAnualDeReceitasFailure = createAction(
  '[App] Buscar Media Anual De Receitas Failure',
  (payload: { error: unknown }) => ({ payload }),
);

export const buscarReceitasMensais = createAction(
  '[App] Buscar Receitas Mensais',
  (payload: { userId: string; year: number }) => ({ payload }),
);
export const buscarReceitasMensaisSuccess = createAction(
  '[App] Buscar Receitas Mensais Success',
  (payload: { receitasMensais: ReceitaMensalDTO[] }) => ({ payload }),
);
export const buscarReceitasMensaisFailure = createAction(
  '[App] Buscar Receitas Mensais Failure',
  (payload: { error: unknown }) => ({ payload }),
);

// Union type for all actions
export type AppActions = AppLoad | AppLoadSuccess | AppLoadFailure;
