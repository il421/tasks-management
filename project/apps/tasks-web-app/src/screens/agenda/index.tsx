import { FunctionComponent } from "react";
import { DateTime } from "luxon";
import { TasksList } from "../__shared-sub_screens";
import { SectionHeading } from "../../ui-components/section-heading";

const today = DateTime.now().toISODate();
export const AgendaScreen: FunctionComponent = () => {
  return (
    <section>
      <SectionHeading>Tasks due today and overdue</SectionHeading>
      <TasksList filter={{ dueDate: today }} />
    </section>
  );
};
