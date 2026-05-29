import { View, type ViewProps } from "react-native";

type Props = ViewProps & {
  muted?: boolean;
};

export function Card({ muted = false, className, children, ...props }: Props) {
  return (
    <View
      className={`rounded-2xl border border-border p-4 ${
        muted ? "bg-surface-muted" : "bg-surface"
      } ${className ?? ""}`}
      {...props}
    >
      {children}
    </View>
  );
}
