import { GatewaysContext } from "./gateways.context";
import { useContext } from "react";

export const useGateways = () => useContext(GatewaysContext);
