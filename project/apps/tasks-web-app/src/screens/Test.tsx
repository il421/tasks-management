import { useSearchTasks } from "../libs/queries/tasks";

export const Test = () => {
  const { data, isLoading } = useSearchTasks({});
  console.log(isLoading);
  console.log(data);
  return (
    <ul>
      {data?.map((d) => (
        <li>{d.title}</li>
      ))}
    </ul>
  );
};
