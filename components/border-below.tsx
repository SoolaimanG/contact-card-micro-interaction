"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FC, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BorderBelowProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  className?: string;
  borderColor?: string;
  showBorder?: boolean;
  title?: string;
  titleClassName?: string;
}

export const BorderBelow: FC<BorderBelowProps> = ({
  children,
  className,
  borderColor = "border-gray-400",
  showBorder = false,
  title,
  titleClassName,
  ...props
}) => {
  // Extract the color from borderColor (e.g., "border-blue-500" -> "blue-500")
  const colorClass = borderColor.replace("border-", "");
  const textColorClass = `text-${colorClass}`;

  return (
    <div
      className={cn(
        "relative px-0.5 pr-1 w-fit h-fit group cursor-pointer",
        className,
      )}
      {...props}
    >
      <AnimatePresence>
        {showBorder && (
          <>
            {/* Bottom border */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={cn(
                "absolute -bottom-2 left-0 h-full w-full border-dashed border-b-[2px] pointer-events-none origin-center",
                borderColor,
              )}
            />

            {/* Left vertical border */}
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              exit={{ scaleY: 0, opacity: 0 }}
              transition={{ duration: 0.25, delay: 0.1, ease: "easeOut" }}
              className={cn(
                "absolute -bottom-2 left-0 h-1/2 border-dashed border-l-[2px] pointer-events-none origin-top",
                borderColor,
              )}
            />

            {/* Right vertical border */}
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              exit={{ scaleY: 0, opacity: 0 }}
              transition={{ duration: 0.25, delay: 0.1, ease: "easeOut" }}
              className={cn(
                "absolute -bottom-2 right-0 h-1/2 border-dashed border-r-[2px] pointer-events-none origin-top",
                borderColor,
              )}
            />

            {/* Title label */}
            {title && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2, delay: 0.15 }}
                className={cn(
                  "absolute -bottom-14 left-1/2 -translate-x-1/2 whitespace-nowrap",
                  "text-[18px] font-medium text-gray-500 tracking-wide",

                  titleClassName,
                )}
              >
                {title}
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>

      {children}
    </div>
  );
};
