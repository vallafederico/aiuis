import type { HastElement, HastNode, HastRoot } from "@content-software/client";

export type {
  HastComment,
  HastElement,
  HastNode,
  HastProperties,
  HastRoot,
  HastText,
} from "@content-software/client";

export function hastChildren(node: HastNode): HastNode[] {
  return "children" in node ? node.children : [];
}

export function hastToPlainText(node: HastNode): string {
  if (node.type === "text") return node.value;
  if (node.type === "comment") return "";
  return hastChildren(node).map(hastToPlainText).join("");
}

export function hastClassNames(node: HastElement): string[] {
  const cls = node.properties?.className;
  if (Array.isArray(cls)) return cls.map(String);
  if (typeof cls === "string") return cls.split(/\s+/).filter(Boolean);
  return [];
}

export function hastHasClass(node: HastElement, name: string): boolean {
  return hastClassNames(node).includes(name);
}

/** Skip whitespace-only text nodes (line-break padding between block siblings). */
export function isMeaningfulNode(node: HastNode): boolean {
  if (node.type === "comment") return false;
  if (node.type === "text") return node.value.trim().length > 0;
  return true;
}

/**
 * Pull the first `<aside class={className}>` out of a root's direct children,
 * returning it plus a root with that node removed (other children untouched).
 * Used to lift `:::foreword` out of body_hast so it can render above the
 * article rather than inline within CmsBody.
 */
export function extractAside(
  root: HastNode | null | undefined,
  className: string,
): { node: HastElement | null; rest: HastNode | null | undefined } {
  if (root?.type !== "root") return { node: null, rest: root };
  const children = hastChildren(root);
  const idx = children.findIndex(
    (c): c is HastElement =>
      c.type === "element" && c.tagName === "aside" && hastHasClass(c, className),
  );
  if (idx === -1) return { node: null, rest: root };
  const node = children[idx] as HastElement;
  const rest: HastRoot = { type: "root", children: children.filter((_, i) => i !== idx) };
  return { node, rest };
}
