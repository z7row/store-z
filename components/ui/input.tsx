import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-12 w-full rounded-md border border-transparent bg-cloud px-4 text-base text-ink outline-none transition-colors placeholder:text-mute focus:border-ink focus:bg-canvas disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-24 w-full rounded-md border border-transparent bg-cloud px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-mute focus:border-ink focus:bg-canvas disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "mb-2 block text-sm font-medium text-ink",
      className,
    )}
    {...props}
  />
));
Label.displayName = "Label";

const FieldError = ({ children }: { children?: React.ReactNode }) => {
  if (!children) return null;
  return (
    <p className="mt-2 text-xs font-medium text-sale" role="alert">
      {children}
    </p>
  );
};

export { Input, Textarea, Label, FieldError };
