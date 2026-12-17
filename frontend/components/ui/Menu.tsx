"use client";

/**
 * Menu — Accessible dropdown menu built on Radix UI Dropdown Menu.
 *
 * Radix owns the interaction model: trigger state, keyboard navigation,
 * typeahead, focus management, ARIA attributes, and click-outside-to-close.
 * This module only layers OboLearn design tokens on top.
 *
 * Note: `@radix-ui/react-menu` (the lower-level package) has no trigger
 * primitive, so menus must be built from `@radix-ui/react-dropdown-menu`.
 */

import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight, Circle } from "lucide-react";

const Menu = DropdownMenuPrimitive.Root;
const MenuTrigger = DropdownMenuPrimitive.Trigger;
const MenuGroup = DropdownMenuPrimitive.Group;
const MenuPortal = DropdownMenuPrimitive.Portal;
const MenuSub = DropdownMenuPrimitive.Sub;
const MenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const itemBase =
  "relative flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-3 py-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:h-4 [&>svg]:w-4 [&>svg]:shrink-0";

type MenuContentProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Content
>;

function MenuContent({ className, sideOffset = 8, ...props }: MenuContentProps) {
  return (
    <MenuPortal>
      <DropdownMenuPrimitive.Content
        sideOffset={sideOffset}
        className={cx(
          "z-50 min-w-[13rem] overflow-hidden rounded-xl border border-border bg-bg-primary p-1.5 shadow-lg shadow-slate-900/10",
          "origin-[var(--radix-dropdown-menu-content-transform-origin)]",
          "data-[state=open]:animate-menu-in data-[state=closed]:animate-menu-out",
          className,
        )}
        {...props}
      />
    </MenuPortal>
  );
}
MenuContent.displayName = "MenuContent";

type MenuItemProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Item
> & {
  variant?: "default" | "destructive";
};

function MenuItem({
  className,
  variant = "default",
  ...props
}: MenuItemProps) {
  return (
    <DropdownMenuPrimitive.Item
      className={cx(
        itemBase,
        variant === "destructive"
          ? "text-error data-[highlighted]:bg-error-light data-[highlighted]:text-error"
          : "text-text-secondary data-[highlighted]:bg-bg-tertiary data-[highlighted]:text-text-primary",
        className,
      )}
      {...props}
    />
  );
}
MenuItem.displayName = "MenuItem";

type MenuCheckboxItemProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.CheckboxItem
>;

function MenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: MenuCheckboxItemProps) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      checked={checked}
      className={cx(itemBase, "pl-9 text-text-secondary", className)}
      {...props}
    >
      <span className="absolute left-3 flex h-4 w-4 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <Check className="h-4 w-4 text-primary" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}
MenuCheckboxItem.displayName = "MenuCheckboxItem";

type MenuRadioItemProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.RadioItem
>;

function MenuRadioItem({ className, children, ...props }: MenuRadioItemProps) {
  return (
    <DropdownMenuPrimitive.RadioItem
      className={cx(itemBase, "pl-9 text-text-secondary", className)}
      {...props}
    >
      <span className="absolute left-3 flex h-4 w-4 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <Circle className="h-2 w-2 fill-primary text-primary" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
}
MenuRadioItem.displayName = "MenuRadioItem";

type MenuLabelProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Label
>;

function MenuLabel({ className, ...props }: MenuLabelProps) {
  return (
    <DropdownMenuPrimitive.Label
      className={cx("px-3 py-2 text-text-primary", className)}
      {...props}
    />
  );
}
MenuLabel.displayName = "MenuLabel";

type MenuSeparatorProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Separator
>;

function MenuSeparator({ className, ...props }: MenuSeparatorProps) {
  return (
    <DropdownMenuPrimitive.Separator
      className={cx("-mx-1.5 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}
MenuSeparator.displayName = "MenuSeparator";

type MenuShortcutProps = React.HTMLAttributes<HTMLSpanElement>;

function MenuShortcut({ className, ...props }: MenuShortcutProps) {
  return (
    <span
      className={cx("ml-auto text-xs tracking-widest text-text-muted", className)}
      {...props}
    />
  );
}
MenuShortcut.displayName = "MenuShortcut";

type MenuSubTriggerProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.SubTrigger
>;

function MenuSubTrigger({ className, children, ...props }: MenuSubTriggerProps) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      className={cx(
        itemBase,
        "text-text-secondary data-[highlighted]:bg-bg-tertiary data-[highlighted]:text-text-primary data-[state=open]:bg-bg-tertiary",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRight className="ml-auto h-4 w-4" />
    </DropdownMenuPrimitive.SubTrigger>
  );
}
MenuSubTrigger.displayName = "MenuSubTrigger";

type MenuSubContentProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.SubContent
>;

function MenuSubContent({ className, ...props }: MenuSubContentProps) {
  return (
    <DropdownMenuPrimitive.SubContent
      className={cx(
        "z-50 min-w-[10rem] overflow-hidden rounded-xl border border-border bg-bg-primary p-1.5 shadow-lg shadow-slate-900/10",
        "data-[state=open]:animate-menu-in",
        className,
      )}
      {...props}
    />
  );
}
MenuSubContent.displayName = "MenuSubContent";

export {
  Menu,
  MenuTrigger,
  MenuPortal,
  MenuContent,
  MenuItem,
  MenuCheckboxItem,
  MenuRadioItem,
  MenuRadioGroup,
  MenuGroup,
  MenuLabel,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubTrigger,
  MenuSubContent,
};
