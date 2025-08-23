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
//
// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries
//
// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyABEJ8kHB67giPsHUml4qzrDVy1yRXCpik",
//   authDomain: "forsyth-barr-bbf64.firebaseapp.com",
//   projectId: "forsyth-barr-bbf64",
//   storageBucket: "forsyth-barr-bbf64.firebasestorage.app",
//   messagingSenderId: "482958046436",
//   appId: "1:482958046436:web:08907d567cb020967be8f1",
// };
//
// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);
