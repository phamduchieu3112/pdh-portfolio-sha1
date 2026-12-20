import { ArrowUpRight } from "lucide-react";

export function StoreLink({ id }: { id: string }) {
  if (id !== "pdhkey") return null;
  return <a href="https://apps.microsoft.com/detail/9PLQHVJ5L7L6" target="_blank" rel="noopener noreferrer" className="action primary">
    Microsoft Store <ArrowUpRight size={16} aria-hidden />
  </a>;
}
