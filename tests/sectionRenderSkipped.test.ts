import { describe, expect, it } from "vitest";
import { isSectionRenderSkipped } from "../src/vue/composables/useVirtualSectionWindow";

// A section is measured only once the browser has rendered it: while
// `content-visibility: auto` skips it, its height is a placeholder.
function section(child: object | null): HTMLElement {
    return { firstElementChild: child } as unknown as HTMLElement;
}

describe("isSectionRenderSkipped", () => {
    it("reads a skipped section from its first child's visibility", () => {
        const seen: unknown[] = [];
        const skipped = section({ checkVisibility: (o: unknown) => (seen.push(o), false) });
        expect(isSectionRenderSkipped(skipped)).toBe(true);
        expect(seen).toEqual([{ contentVisibilityAuto: true }]);
        expect(isSectionRenderSkipped(section({ checkVisibility: () => true }))).toBe(false);
    });

    it("treats an empty section or a browser without checkVisibility as rendered", () => {
        expect(isSectionRenderSkipped(section(null))).toBe(false);
        expect(isSectionRenderSkipped(section({}))).toBe(false);
    });
});
