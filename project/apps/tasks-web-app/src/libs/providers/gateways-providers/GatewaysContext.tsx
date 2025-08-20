import { IGatewaysContext } from "./gateways-context.interface";
import { createContext } from "react";

export const GatewaysContext = createContext<IGatewaysContext>(
  {} as IGatewaysContext
);
