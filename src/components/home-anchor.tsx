import type { ComponentPropsWithoutRef } from "react";

// Native fragment navigation avoids restoring cached dialogs and duplicating
// the previous hash on return from an article.
export function HomeAnchor({ section, ...props }: Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  section: "hero" | "projects" | "contact";
}) {
  return <a {...props} href={"/#" + section} />;
}
