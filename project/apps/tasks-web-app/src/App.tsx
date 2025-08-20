import { FunctionComponent } from "react";
import { QueriesProvider } from "./libs/providers/queries-provider/QueriesProvider";
import { Test } from "./screens/Test";
import "./global-styles/reset.css";

export const App: FunctionComponent = () => {
  return (
    <QueriesProvider>
      <h1>Ilya the best</h1>
      <Test />
    </QueriesProvider>
  );
};
