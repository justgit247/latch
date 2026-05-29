import { View, type ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ScreenProps = ViewProps & {
  safe?: boolean;
  padded?: boolean;
};

export function Screen({
  safe = true,
  padded = true,
  className,
  children,
  ...props
}: ScreenProps) {
  const Container = safe ? SafeAreaView : View;
  const baseClass = padded
    ? "flex-1 bg-background px-6"
    : "flex-1 bg-background";

  return (
    <Container className={`${baseClass} ${className ?? ""}`} {...props}>
      {children}
    </Container>
  );
}
