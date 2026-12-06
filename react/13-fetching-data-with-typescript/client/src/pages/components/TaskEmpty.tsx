interface TaskEmptyProps {
  icon: string;
  iconDesc: string;
  title: string;
  desc: string;
}

const TaskEmpty = ({ icon, iconDesc, title, desc }: TaskEmptyProps) => {
  return (
    <div className="flex h-full flex-col items-center justify-center py-12 text-center">
      <img src={icon} alt={iconDesc} />
      <h3 className="mt-3 font-semibold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-400">{desc}</p>
    </div>
  );
};

export default TaskEmpty;
