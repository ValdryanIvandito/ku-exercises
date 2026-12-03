interface ButtonIconProps {
  icon: string;
  iconDesc: string;
  dataIndex?: string | number;
  onClick: (value: string | number | undefined) => void;
}

const ButtonIcon = ({
  icon,
  iconDesc,
  dataIndex,
  onClick,
}: ButtonIconProps) => {
  const handleClick = () => {
    onClick(dataIndex);
  };

  return (
    <button
      className="cursor-pointer bg-transparent"
      type="button"
      onClick={handleClick}
    >
      <img src={icon} alt={iconDesc} />
    </button>
  );
};

export default ButtonIcon;
