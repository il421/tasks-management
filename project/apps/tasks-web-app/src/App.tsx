import { FunctionComponent } from "react";
import { QueriesProvider } from "./services/providers/queries-provider/QueriesProvider";
import "./../reset.css";
import "./../index.css";
import "animate.css";
import { RoutingProvider } from "./services/providers/routing-provider/RoutingProvider";

export const App: FunctionComponent = () => {
  return (
    <QueriesProvider>
      <RoutingProvider />
    </QueriesProvider>
  );
};
