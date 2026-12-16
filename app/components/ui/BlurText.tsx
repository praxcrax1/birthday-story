// React Bits BlurText, reduced to its staggered word entrance for this story.
// CSS owns the timing and reduced-motion alternative. The scene observer owns activation.
import { Fragment, type CSSProperties } from "react";

export default function BlurText({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>{index > 0 && " "}<span data-word style={{ "--i": index } as CSSProperties}>{word}</span></Fragment>
  ));
}
