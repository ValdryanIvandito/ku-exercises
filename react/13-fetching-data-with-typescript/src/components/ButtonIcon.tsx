interface ButtonIconProps {
  icon: string;
  iconDesc: string;
  onClick: () => void;
}

const ButtonIcon = ({ icon, iconDesc, onClick }: ButtonIconProps) => {
  return (
    <button
      className="cursor-pointer bg-transparent"
      type="button"
      onClick={onClick}
    >
      <img src={icon} alt={iconDesc} />
    </button>
  );
};

export default ButtonIcon;
