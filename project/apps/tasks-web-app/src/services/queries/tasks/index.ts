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
import { useNotificationsStore } from "../../../stores";
import { TASK_MESSAGES } from "./tasks-messages.constants";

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

export const useGetTask = (id?: string) => {
  const { tasks } = useGateways();
  return useQuery<TaskModel | undefined, AxiosError>({
    queryKey: [QueryKeys.tasks, id],
    queryFn: async () => {
      if (id) {
        const res = await tasks.get(id);
        return new TaskModel(res);
      }

      return undefined;
    },
    enabled: !!id,
  });
};

export const useCreateTask = () => {
  const { tasks } = useGateways();
  const { success, error, setShowOverlay } = useNotificationsStore();
  const queryClient = useQueryClient();

  return useMutation<TaskRdo, AxiosError, TaskDto>({
    mutationFn: tasks.create,
    onSuccess: async () => {
      await invalidateAllTasks(queryClient);
      setShowOverlay(false);
      success(TASK_MESSAGES.UPDATED);
    },
    onError: (e) => {
      setShowOverlay(false);
      error(e.message);
    },
  });
};

export const useUpdateTask = () => {
  const { tasks } = useGateways();
  const { success, error, setShowOverlay } = useNotificationsStore();
  const queryClient = useQueryClient();

  return useMutation<TaskRdo, AxiosError, { id: string; payload: TaskDto }>({
    mutationFn: ({ id, payload }) => tasks.update(id, payload),
    onSuccess: async () => {
      await invalidateAllTasks(queryClient);
      setShowOverlay(false);
      success(TASK_MESSAGES.UPDATED);
    },
    onError: (e) => {
      setShowOverlay(false);
      error(e.message);
    },
  });
};

export const useDeleteTask = () => {
  const { tasks } = useGateways();
  const { success, error, setShowOverlay } = useNotificationsStore();
  const queryClient = useQueryClient();

  return useMutation<void, AxiosError, string>({
    mutationFn: tasks.delete,
    onSuccess: async () => {
      await invalidateAllTasks(queryClient);
      setShowOverlay(false);
      success(TASK_MESSAGES.DELETED);
    },
    onError: (e) => {
      setShowOverlay(false);
      error(e.message);
    },
  });
};
