"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface AccordionItemProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
}

export function Accordion({ children }: { children: React.ReactNode }) {
  return <div className="space-y-2 divide-y divide-gray-200">{children}</div>;
}

export function AccordionItem({ trigger, children }: AccordionItemProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="overflow-hidden transition-all duration-300">
      <AccordionTrigger isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </AccordionTrigger>
      <AccordionContent isOpen={isOpen}>{children}</AccordionContent>
    </div>
  );
}

function AccordionTrigger({
  children,
  onClick,
  isOpen,
}: {
  children: React.ReactNode;
  onClick: () => void;
  isOpen: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left py-3 text-gray-900 font-semibold flex justify-between items-center hover:text-blue-600 transition-colors"
    >
      <span>{children}</span>
      <span
        className={cn(
          "transform transition-transform duration-300",
          isOpen ? "rotate-180" : "rotate-0"
        )}
      >
        ▼
      </span>
    </button>
  );
}

function AccordionContent({
  children,
  isOpen,
}: {
  children: React.ReactNode;
  isOpen: boolean;
}) {
  return (
    <div
      className={cn(
        "grid transition-all duration-300 ease-in-out text-sm text-gray-600",
        isOpen
          ? "grid-rows-[1fr] opacity-100 py-2"
          : "grid-rows-[0fr] opacity-0"
      )}
      style={{ overflow: "hidden" }}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

export { AccordionTrigger, AccordionContent };
