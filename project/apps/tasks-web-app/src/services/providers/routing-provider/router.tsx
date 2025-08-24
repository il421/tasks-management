import { createBrowserRouter } from "react-router-dom";
import { AgendaScreen } from "../../../screens/agenda";
import { TasksScreen } from "../../../screens/tasks";
import { MainLayout } from "../../../core-components";
import { redirectToAgenda } from "./router.utils";
import { NotFound } from "../../../core-components/not-found/NotFound";
import { CreateTaskScreen } from "../../../screens/create-task";
import { EditTaskScreen } from "../../../screens/edit-task";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        loader: redirectToAgenda,
      },
      {
        path: "agenda",
        element: <AgendaScreen />,
      },
      {
        path: "tasks",
        element: <TasksScreen />,
      },
      {
        path: "tasks/add",
        element: <CreateTaskScreen />,
      },
      {
        path: "tasks/edit/:id",
        element: <EditTaskScreen />,
      },
      // 404 for anything else under the root
      { path: "*", element: <NotFound /> },
    ],
  },
]);
