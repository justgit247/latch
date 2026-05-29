import { Text as RNText, type TextProps } from "react-native";

type Variant = "title" | "subtitle" | "body" | "caption" | "label";

const variantClasses: Record<Variant, string> = {
  title: "text-3xl font-bold text-foreground",
  subtitle: "text-xl font-semibold text-foreground-emphasis",
  body: "text-base text-foreground",
  caption: "text-sm text-foreground-secondary",
  label: "text-sm font-medium text-foreground",
};

type Props = TextProps & {
  variant?: Variant;
};

export function Text({ variant = "body", className, ...props }: Props) {
  return (
    <RNText
      className={`${variantClasses[variant]} ${className ?? ""}`}
      {...props}
    />
  );
}
