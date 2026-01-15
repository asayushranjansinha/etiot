import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "@/store";

interface AppProvidersProps {
  children: React.ReactNode;
}

/**
 * Application providers wrapper
 * Includes Redux store and Router
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <Provider store={store}>
      <BrowserRouter>{children}</BrowserRouter>
    </Provider>
  );
}
