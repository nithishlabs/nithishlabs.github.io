"use client";
import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const BoxesCore = ({ className, ...rest }: { className?: string }) => {
  const rows = new Array(22).fill(1);
  const cols = new Array(18).fill(1);
  const colors = [
    "#181c24",
    "#1d222c",
    "#232936",
    "#2a3140",
    "#323a4c",
    "#1f2430",
    "#272e3d",
  ];
  const getRandomColor = () => {
    return colors[Math.floor(Math.random() * colors.length)];
  };

  return (
    <div
      style={{
        transform: `translate(-28%,-46%) skewX(-48deg) skewY(14deg) scale(1.02) rotate(0deg) translateZ(0)`,
      }}
      className={cn(
        "absolute -top-1/4 left-1/4 z-0 flex h-full w-full -translate-x-1/2 -translate-y-1/2 p-4",
        className,
      )}
      {...rest}
    >
      {rows.map((_, i) => (
        <motion.div
          key={`row` + i}
          className="relative h-20 w-32 border-l border-white/[0.06]"
        >
          {cols.map((_, j) => (
            <motion.div
              whileHover={{
                backgroundColor: `${getRandomColor()}`,
                transition: { duration: 0 },
              }}
              animate={{
                transition: { duration: 1.6 },
              }}
              key={`col` + j}
              className={cn(
                "relative h-20 w-32 border-t border-r border-white/[0.06]",
                j % 2 === 0 &&
                  i % 2 === 0 &&
                  "before:pointer-events-none before:absolute before:-top-[5px] before:-left-[1px] before:h-[9px] before:w-px before:bg-white/[0.14] after:pointer-events-none after:absolute after:-top-[1px] after:-left-[5px] after:h-px after:w-[9px] after:bg-white/[0.14]",
              )}
            />
          ))}
        </motion.div>
      ))}
    </div>
  );
};

export const Boxes = React.memo(BoxesCore);
