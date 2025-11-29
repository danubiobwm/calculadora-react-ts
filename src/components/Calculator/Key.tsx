type Props = {
  label: string;
  type?: "number" | "operation" | "clear" | "equals";
  onClick: () => void;
};

export default function Key({ label, type, onClick }: Props) {
  // 1. Define uma variável para verificar se o label é '0'
  const isZero = label === "0";

  const className =
    "key " +
    (type === "operation" ? "key-operation " : "") +
    (type === "equals" ? "key-equals " : "") +
    (type === "clear" ? "key-clear " : "") +
    (isZero ? "key-zero " : "");

  return (
    <button className={className} onClick={onClick}>
      {label}
    </button>
  );
}
