import { FunctionComponent } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";

export const RoutingProvider: FunctionComponent = () => {
  return <RouterProvider router={router} />;
};
