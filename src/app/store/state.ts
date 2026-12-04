import {
  CategoryDTO,
  MonthlyPatrimonyTotalDTO,
  MovementDTO,
  Page,
  PatrimonyDTO,
  ReceitaMensalDTO,
} from '../core/models/api.models';

// Define the application state interface
export interface AppState {
  // Add feature states here as the app grows
  // For example:
  // auth: AuthState;
  // dashboard: DashboardState;

  // Placeholder for app-level state
  app: {
    loading: boolean;
    error: string | null;
    dateRange: {
      start: Date | null;
      end: Date | null;
    };
    receitas: MovementDTO[];
    despesas: MovementDTO[];
    patrimonios: PatrimonyDTO[];
    patrimoniosPorMes: MonthlyPatrimonyTotalDTO[];
    patrimonioTotalPorMes: number;
    historicoPatrimonio: {
      patrimonios: PatrimonyDTO[];
      mesReferencia: number;
    }[];
    categorias: CategoryDTO[];
    mediaAnualDeReceitas: number;
    receitasMensais: ReceitaMensalDTO[];
  };
}
