import { FunctionComponent, PropsWithChildren } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GatewaysContext } from "../gateways-providers";
import { TasksGateway } from "../../gateways";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60000,
    },
  },
});

export const QueriesProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const tasks = new TasksGateway();
  return (
    <GatewaysContext.Provider value={{ tasks }}>
      <QueryClientProvider children={children} client={queryClient} />
    </GatewaysContext.Provider>
  );
};
