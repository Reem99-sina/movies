import React, { forwardRef, useImperativeHandle } from "react";
import { Button } from "./button.component";


export interface ModalRef {
  open: () => void;
  close: () => void;
}

interface Props {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl"|"2xl";
  className?: string;
  Footer?: React.ReactNode;
}

export const CustomModalExample = forwardRef<ModalRef, Props>(
  ({ children, Footer, size = "md", className }, ref) => {
    const [isVisible, setIsVisible] = React.useState(false);

    useImperativeHandle(ref, () => ({
      open: () => setIsVisible(true),
      close: () => setIsVisible(false),
    }));

    // Map size to Tailwind classes
    const sizeClasses: Record<NonNullable<Props["size"]>, string> = {
      sm: "max-w-sm",
      md: "max-w-md",
      lg: "max-w-lg",
      xl: "max-w-2xl",
      "2xl":"max-w-4xl"
    };

    return (
      <div className="">
        {isVisible && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            {/* Modal Container */}
            <div
              className={`max-h-[80vh] overflow-y-auto rounded-lg shadow-lg w-full  relative animate-[fadeIn_0.2s_ease-in-out] ${sizeClasses[size]} ${className || ""}`}
            >
              {/* Close button */}
              <div className="flex items-center justify-end relative">
                <Button
                  onClick={() => setIsVisible(false)}
                  className="!w-auto !bg-transparent !text-white !text-3xl !font-black hover:text-gray-800 !absolute top-4 right-4 z-50"
                  text="✕"
                />
              </div>

              {/* Content */}
              {children}

              {/* Footer */}
              {Footer && <div className="flex justify-end gap-3 mt-4">{Footer}</div>}
            </div>
          </div>
        )}
      </div>
    );
  }
);
