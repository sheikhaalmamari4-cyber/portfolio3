import type { Ref } from "react";

function LeafShape({
  fill,
  opacity = 1,
}: {
  fill: string;
  opacity?: number;
}) {
  return (
    <svg viewBox="0 0 200 260" className="h-full w-full" aria-hidden="true">
      <path
        d="M100 10C40 40 15 110 30 175c9 40 40 68 70 75 30-7 61-35 70-75 15-65-10-135-70-165Z"
        fill={fill}
        opacity={opacity}
      />
      <path
        d="M100 30V245"
        stroke="rgba(5,15,9,0.35)"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M100 70C80 90 65 110 55 130M100 70C120 90 135 110 145 130M100 130C82 150 68 168 58 188M100 130C118 150 132 168 142 188"
        stroke="rgba(5,15,9,0.25)"
        strokeWidth="2.5"
        fill="none"
      />
    </svg>
  );
}

export default function ForegroundLeaves({
  nearRef,
  farRef,
}: {
  nearRef: Ref<HTMLDivElement>;
  farRef: Ref<HTMLDivElement>;
}) {
  return (
    <>
      <div
        ref={farRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 will-change-transform"
      >
        <div className="absolute -left-10 top-[-8%] h-64 w-48 -rotate-[18deg] opacity-70 sm:h-80 sm:w-60">
          <LeafShape fill="#0a1f13" />
        </div>
        <div className="absolute -right-12 top-[-4%] h-56 w-44 rotate-[24deg] opacity-60 sm:h-72 sm:w-56">
          <LeafShape fill="#0a1f13" />
        </div>
      </div>

      <div
        ref={nearRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 will-change-transform"
      >
        <div className="absolute -bottom-10 -left-16 h-72 w-56 rotate-[8deg] opacity-90 sm:h-96 sm:w-72 md:h-[28rem] md:w-80">
          <LeafShape fill="#050e09" />
        </div>
        <div className="absolute -bottom-16 -right-14 h-80 w-60 -rotate-[12deg] opacity-90 sm:h-[26rem] sm:w-72 md:h-[30rem] md:w-80">
          <LeafShape fill="#050e09" />
        </div>
        <div className="absolute -bottom-8 left-1/3 hidden h-40 w-32 rotate-[35deg] opacity-70 md:block">
          <LeafShape fill="#081b11" />
        </div>
      </div>
    </>
  );
}
