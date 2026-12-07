import { useQueryClient, useMutation } from "@tanstack/react-query";
import { HttpService } from "@/services/http";
import type { EditedTaskObject } from "@/types/Task";

export const useEditTask = (key: string) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, name, isActive }: EditedTaskObject) => {
      return HttpService.editedTask(id, name, isActive);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [key] });
    },

    onError: (err) => {
      console.error(err);
    },
  });

  return {
    editTask: mutation.mutate,
  };
};
