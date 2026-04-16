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
  };
}