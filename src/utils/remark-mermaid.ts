import { visit } from "unist-util-visit";
import type { Root, Code, Html } from "mdast";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Turns ```mermaid fenced code blocks into <pre class="mermaid"> elements
 * before Shiki sees them. They're rendered client-side by MermaidDiagrams.
 */
export default function remarkMermaid() {
  return (tree: Root) => {
    visit(tree, "code", (node: Code, index, parent) => {
      if (node.lang !== "mermaid" || !parent || index === undefined) return;
      const html: Html = {
        type: "html",
        value: `<figure class="mermaid-figure not-prose"><pre class="mermaid" data-mermaid-src="${escape(node.value).replace(/"/g, "&quot;")}">${escape(node.value)}</pre></figure>`,
      };
      parent.children.splice(index, 1, html);
    });
  };
}
