type ColorVariants = {
  purple: string;
  blue: string;
  green: string;
};

const bgColor: ColorVariants = {
  purple: "bg-linear-to-b from-purple-from to-purple-to",
  blue: "bg-linear-to-b from-blue-from to-blue-to",
  green: "bg-linear-to-b from-green-from to-green-to",
};

const textColor: ColorVariants = {
  purple: "text-purple-foreground",
  blue: "text-blue-foreground",
  green: "text-green-foreground",
};

type ColorVariant = keyof ColorVariants;

export { bgColor, textColor };
export type { ColorVariant };
