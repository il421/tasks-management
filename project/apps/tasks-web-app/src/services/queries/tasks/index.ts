import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
} from "@tanstack/react-query";
import { QueryKeys } from "../queries-keys.enum";
import { useGateways } from "../../providers/gateways-providers";
import { AxiosError } from "axios";
import { TaskArgs, TaskDto, TaskRdo } from "../../gateways";
import { TaskModel } from "../../models";

const invalidateAllTasks = (queryClient: QueryClient) => {
  return queryClient.refetchQueries({ queryKey: [QueryKeys.tasks] });
};

export const useSearchTasks = (args?: TaskArgs) => {
  const { tasks } = useGateways();
  return useQuery<TaskModel[], AxiosError>({
    queryKey: [QueryKeys.tasks, args],
    queryFn: async () => {
      const data = await tasks.search(args);
      return data.map((task) => new TaskModel(task));
    },
  });
};

export const useGetTask = (id: string) => {
  const { tasks } = useGateways();
  return useQuery<TaskRdo, AxiosError>({
    queryKey: [QueryKeys.tasks, id],
    queryFn: () => tasks.get(id),
  });
};

export const useCreateTask = () => {
  const { tasks } = useGateways();
  const queryClient = useQueryClient();
  return useMutation<TaskRdo, AxiosError, TaskDto>({
    mutationFn: tasks.create,
    onSuccess: () => invalidateAllTasks(queryClient),
  });
};

export const useUpdateTask = () => {
  const { tasks } = useGateways();
  const queryClient = useQueryClient();
  return useMutation<TaskRdo, AxiosError, { id: string; payload: TaskDto }>({
    mutationFn: ({ id, payload }) => tasks.update(id, payload),
    onSuccess: () => invalidateAllTasks(queryClient),
  });
};

export const useDeleteTask = () => {
  const { tasks } = useGateways();
  const queryClient = useQueryClient();
  return useMutation<void, AxiosError, string>({
    mutationFn: tasks.delete,
    onSuccess: () => invalidateAllTasks(queryClient),
  });
};
