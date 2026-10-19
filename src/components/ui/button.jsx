import React from "react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const variantClasses = {
  default: "bg-white text-slate-950 hover:bg-zinc-200",
  outline: "border border-white/15 bg-white/5 text-white hover:bg-white/10",
};

const sizeClasses = {
  default: "h-10 px-4 py-2",
  lg: "h-11 px-6 py-3",
};

export function Button({
  asChild = false,
  className = "",
  variant = "default",
  size = "default",
  children,
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant] || variantClasses.default,
    sizeClasses[size] || sizeClasses.default,
    className
  );

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: cn(classes, children.props.className),
      ...props,
    });
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
