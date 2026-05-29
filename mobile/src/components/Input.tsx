import { TextInput, View, type TextInputProps } from "react-native";
import { Text } from "./Text";

type Props = TextInputProps & {
  label: string;
  error?: string;
};

export function Input({ label, error, className, ...props }: Props) {
  return (
    <View className="gap-2">
      <Text variant="label">{label}</Text>
      <TextInput
        className={`h-12 rounded-xl border border-border bg-background px-4 text-base text-foreground ${
          error ? "border-foreground" : ""
        } ${className ?? ""}`}
        placeholderTextColor="#A3A3A3"
        {...props}
      />
      {error ? <Text className="text-sm text-foreground-secondary">{error}</Text> : null}
    </View>
  );
}
