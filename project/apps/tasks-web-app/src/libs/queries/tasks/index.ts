import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
} from "@tanstack/react-query";
import { QueryKeys } from "../queries-keys.enum";
import { useGateways } from "../../providers/gateways-providers";
import { TaskDto, TaskRdo } from "@project/task";
import { AxiosError } from "axios";

const invalidateAllTasks = (queryClient: QueryClient) => {
  return queryClient.refetchQueries({ queryKey: [QueryKeys.tasks] });
};

export const useSearchTasks = (args: object) => {
  const { tasks } = useGateways();
  return useQuery<TaskRdo[], AxiosError>({
    queryKey: [QueryKeys.tasks, args],
    queryFn: () => tasks.search(args),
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

export const useUpdateTask = (id: string) => {
  const { tasks } = useGateways();
  const queryClient = useQueryClient();
  return useMutation<TaskRdo, AxiosError, TaskDto>({
    mutationFn: (payload) => tasks.update(id, payload),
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
