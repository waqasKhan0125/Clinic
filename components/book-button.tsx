"use client";
import { CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
export function BookButton({ doctor, service, label = "Book Appointment", variant = "default" as const, className }: {
  doctor?: string; service?: string; label?: string; variant?: "default" | "gold" | "outline"; className?: string;
}) {
  return (
    <Button variant={variant} className={className} onClick={() => {
      window.dispatchEvent(new CustomEvent("shifacare:book", { detail: { doctor, service } }));
      document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
    }}>
      <CalendarCheck /> {label}
    </Button>
  );
}
