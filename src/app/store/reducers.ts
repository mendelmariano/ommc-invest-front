import { Action } from '@ngrx/store';
import * as AppActions from './actions';
import { AppState } from './state';

export const initialState: AppState = {
  app: {
    loading: false,
    error: null,
    dateRange: {
      start: null,
      end: null,
    },
    receitas: [],
    despesas: [],
    patrimonios: [],
    patrimoniosPorMes: [],
    historicoPatrimonio: [],
    patrimonioTotalPorMes: 0,
    categorias: [],
    mediaAnualDeReceitas: 0,
    receitasMensais: [],
  },
};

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
    case AppActions.setDateRange.type: {
      const { start, end } = (
        action as ReturnType<typeof AppActions.setDateRange>
      ).payload;
      return {
        ...state,
        app: {
          ...state.app,
          dateRange: { start, end },
        },
      };
    }
    case AppActions.buscarReceitasMesSuccess.type: {
      const { receitas } = (
        action as ReturnType<typeof AppActions.buscarReceitasMesSuccess>
      ).payload;
      return {
        ...state,
        app: {
          ...state.app,
          receitas,
          error: null,
        },
      };
    }
    case AppActions.buscarDespesasMesSuccess.type: {
      const { despesas } = (
        action as ReturnType<typeof AppActions.buscarDespesasMesSuccess>
      ).payload;
      return {
        ...state,
        app: {
          ...state.app,
          despesas,
          error: null,
        },
      };
    }
    case AppActions.buscarReceitasMesFailure.type:
    case AppActions.buscarDespesasMesFailure.type:
    case AppActions.buscarPatrimoniosFailure.type: {
      const { error } = (
        action as ReturnType<
          | typeof AppActions.buscarReceitasMesFailure
          | typeof AppActions.buscarDespesasMesFailure
          | typeof AppActions.buscarPatrimoniosFailure
        >
      ).payload;
      return {
        ...state,
        app: {
          ...state.app,
          error: String(error),
        },
      };
    }
    case AppActions.buscarPatrimoniosPorMesSuccess.type: {
      const { patrimonios } = (
        action as ReturnType<typeof AppActions.buscarPatrimoniosPorMesSuccess>
      ).payload;
      return {
        ...state,
        app: {
          ...state.app,
          patrimoniosPorMes: patrimonios,
          error: null,
        },
      };
    }
    case AppActions.buscarTotalPatrimoniosPorMesSuccess.type: {
      const { patrimonios } = (
        action as ReturnType<
          typeof AppActions.buscarTotalPatrimoniosPorMesSuccess
        >
      ).payload;
      return {
        ...state,
        app: {
          ...state.app,
          patrimonioTotalPorMes: patrimonios,
          error: null,
        },
      };
    }
    case AppActions.buscarPatrimoniosSuccess.type: {
      const { patrimonios } = (
        action as ReturnType<typeof AppActions.buscarPatrimoniosSuccess>
      ).payload;
      return {
        ...state,
        app: {
          ...state.app,
          patrimonios,
          error: null,
        },
      };
    }

    case AppActions.buscarHistoricoPatrimonioSuccess.type: {
      const { patrimonios } = (
        action as ReturnType<typeof AppActions.buscarHistoricoPatrimonioSuccess>
      ).payload;
      return {
        ...state,
        app: {
          ...state.app,
          historicoPatrimonio: patrimonios,
          error: null,
        },
      };
    }

    case AppActions.buscarCategoriasSuccess.type: {
      const { categorias } = (
        action as ReturnType<typeof AppActions.buscarCategoriasSuccess>
      ).payload;
      return {
        ...state,
        app: { ...state.app, categorias },
      };
    }

    case AppActions.buscarMediaAnualDeReceitasSuccess.type: {
      const { media } = (
        action as ReturnType<
          typeof AppActions.buscarMediaAnualDeReceitasSuccess
        >
      ).payload;
      return {
        ...state,
        app: { ...state.app, mediaAnualDeReceitas: media },
      };
    }

    case AppActions.buscarReceitasMensaisSuccess.type: {
      const { receitasMensais } = (
        action as ReturnType<typeof AppActions.buscarReceitasMensaisSuccess>
      ).payload;
      return {
        ...state,
        app: { ...state.app, receitasMensais },
      };
    }
    default:
      return state;
  }
}
