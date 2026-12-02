import type { ReactNode } from "react";

interface InfoCardProps {
  title: string;
  children: ReactNode;
  noBorderTop?: boolean;
}

function InfoCard({ title, children, noBorderTop }: InfoCardProps) {
  return (
    <div
      className={`flex flex-col gap-3.25 items-center w-full pt-5 pb-7 px-5 rounded-4xl bg-white/10 backdrop-blur-[20px] backdrop-saturate-180 border border-white/40 shadow-[0px_8px_40px_0px_rgba(0,0,0,0.08)] ${
        noBorderTop ? "border-t-0" : ""
      }`}
    >
      <p className="text-[1rem] font-bold text-white">{title}</p>
      {children}
    </div>
  );
}

export default InfoCard;
