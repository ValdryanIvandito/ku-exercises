import { useQueryClient, useMutation } from "@tanstack/react-query";
import { HttpService } from "@/services/http";

export const useDeleteTask = (key: string) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (id: number) => {
      return HttpService.deleteTask(id);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [key] });
    },

    onError: (err) => {
      console.error(err);
    },
  });

  return {
    deleteTask: mutation.mutate,
  };
};
