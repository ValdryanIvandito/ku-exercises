import { useQuery } from "@tanstack/react-query";
import { HttpService } from "@/services/http";

export const useTaskList = (key: string) => {
  const { data: taskList, isPending } = useQuery({
    queryKey: [key],
    queryFn: () => HttpService.listTask(),
  });

  const totalTask = taskList?.data ? taskList.data.length : 0;

  const totalActiveTask = taskList?.data
    ? taskList.data.filter((task) => task.isActive).length
    : 0;

  const totalCompletedTask = taskList?.data
    ? taskList.data.filter((task) => !task.isActive).length
    : 0;

  return {
    taskList,
    isPending,
    totalTask,
    totalActiveTask,
    totalCompletedTask,
  };
};
