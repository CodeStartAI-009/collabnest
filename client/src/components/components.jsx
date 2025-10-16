import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import "../styles/styles.css";

// Utility for joining class names
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/* ---------------- BUTTON ---------------- */
const buttonVariants = cva("button-base", {
  variants: {
    variant: {
      default: "button-default",
      destructive: "button-destructive",
      outline: "button-outline",
      secondary: "button-secondary",
      ghost: "button-ghost",
      link: "button-link",
    },
    size: {
      default: "button-md",
      sm: "button-sm",
      lg: "button-lg",
      icon: "button-icon",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

/* ---------------- LABEL ---------------- */
export function Label({ className, ...props }) {
  return <label className={cn("label-base", className)} {...props} />;
}

/* ---------------- INPUT ---------------- */
export function Input({ className, type = "text", ...props }) {
  return <input type={type} className={cn("input-base", className)} {...props} />;
}

/* ---------------- TEXTAREA ---------------- */
export function Textarea({ className, ...props }) {
  return <textarea className={cn("textarea-base", className)} {...props} />;
}

/* ---------------- BADGE ---------------- */
const badgeVariants = cva("badge-base", {
  variants: {
    variant: {
      default: "badge-default",
      secondary: "badge-secondary",
      destructive: "badge-destructive",
      outline: "badge-outline",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export function Badge({ className, variant, asChild = false, ...props }) {
  const Comp = asChild ? Slot : "span";
  return <Comp className={cn(badgeVariants({ variant }), className)} {...props} />;
}

/* ---------------- CARD ---------------- */
export function Card({ className, ...props }) {
  return <div className={cn("card-base", className)} {...props} />;
}

export function CardHeader({ className, ...props }) {
  return <div className={cn("card-header", className)} {...props} />;
}

export function CardTitle({ className, ...props }) {
  return <h4 className={cn("card-title", className)} {...props} />;
}

export function CardDescription({ className, ...props }) {
  return <p className={cn("card-description", className)} {...props} />;
}

export function CardContent({ className, ...props }) {
  return <div className={cn("card-content", className)} {...props} />;
}

export function CardFooter({ className, ...props }) {
  return <div className={cn("card-footer", className)} {...props} />;
}
