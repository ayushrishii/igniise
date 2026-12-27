import { expect, it } from "vitest";
import { escapeHtml } from "./html";

it("escapes HTML-sensitive content in email markup", () => {
  expect(escapeHtml(`<script>"test" & 'value'</script>`)).toBe(
    "&lt;script&gt;&quot;test&quot; &amp; &#39;value&#39;&lt;/script&gt;",
  );
});
