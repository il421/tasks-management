import { FunctionComponent, PropsWithChildren } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GatewaysContext } from "../gateways-providers";
import { TasksGateway } from "../../gateways";
import axios from "axios";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
    },
  },
});

export const QueriesProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const apiInstance = axios.create({ baseURL: "http://localhost:5001/" });
  const tasks = new TasksGateway(apiInstance);
  return (
    <GatewaysContext.Provider value={{ tasks }}>
      <QueryClientProvider children={children} client={queryClient} />;
    </GatewaysContext.Provider>
  );
};
