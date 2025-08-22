import { FunctionComponent } from "react";
import { TasksList } from "../__shared-sub_screens";

export const TasksScreen: FunctionComponent = () => {
  return (
    <section>
      <TasksList filter={{}} />
    </section>
  );
};
