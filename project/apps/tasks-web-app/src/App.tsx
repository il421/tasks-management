import { FunctionComponent } from "react";
import { QueriesProvider } from "./services/providers/queries-provider/QueriesProvider";
import { RoutingProvider } from "./services/providers/routing-provider/RoutingProvider";
import "./../reset.css";
import "./../index.css";
import "animate.css";
import "@project/ui/variables.css";
import "@project/ui/index.esm.css";

export const App: FunctionComponent = () => {
  return (
    <QueriesProvider>
      <RoutingProvider />
    </QueriesProvider>
  );
};
