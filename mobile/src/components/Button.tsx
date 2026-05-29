import {
  Pressable,
  ActivityIndicator,
  type PressableProps,
} from "react-native";
import { Text } from "./Text";

type Variant = "primary" | "secondary" | "ghost";

type Props = PressableProps & {
  title: string;
  variant?: Variant;
  loading?: boolean;
};

const variantClasses: Record<Variant, string> = {
  primary: "bg-foreground active:opacity-80",
  secondary: "bg-background border border-border active:bg-background-secondary",
  ghost: "bg-transparent active:opacity-70",
};

const textClasses: Record<Variant, string> = {
  primary: "text-background font-semibold",
  secondary: "text-foreground font-semibold",
  ghost: "text-foreground-secondary font-medium",
};

export function Button({
  title,
  variant = "primary",
  loading = false,
  disabled,
  className,
  ...props
}: Props) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      className={`h-12 items-center justify-center rounded-xl px-4 ${
        variantClasses[variant]
      } ${isDisabled ? "opacity-50" : ""} ${className ?? ""}`}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === "primary" ? "#FFFFFF" : "#0A0A0A"} />
      ) : (
        <Text className={textClasses[variant]}>{title}</Text>
      )}
    </Pressable>
  );
}
