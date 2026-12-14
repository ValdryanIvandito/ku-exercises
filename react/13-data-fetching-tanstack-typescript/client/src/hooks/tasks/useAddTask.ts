import { useQueryClient, useMutation } from "@tanstack/react-query";
import { HttpService } from "@/services/http";
import type { NewTaskObject } from "@/types/Task";

export const useAddTask = (key: string) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, name, isActive }: NewTaskObject) => {
      return HttpService.createTask(id, name, isActive);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [key] });
    },

    onError: (err) => {
      console.error(err);
    },
  });

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
  };
};
