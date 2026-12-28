interface SplitTitleProps {
  text: string;
  firstClassName?: string;
  secondClassName?: string;
}

export function SplitTitle({
  text,
  firstClassName = "text-deep-brand",
  secondClassName = "text-accent-gold",
}: SplitTitleProps) {
  const words = text.trim().split(/\s+/).filter(Boolean);

  if (words.length <= 1) {
    return <span className={firstClassName}>{text}</span>;
  }

  const splitIndex = Math.ceil(words.length / 2);
  const firstHalf = words.slice(0, splitIndex).join(" ");
  const secondHalf = words.slice(splitIndex).join(" ");

  return (
    <>
      <span className={firstClassName}>{firstHalf}</span>{" "}
      <span className={secondClassName}>{secondHalf}</span>
    </>
  );
}
