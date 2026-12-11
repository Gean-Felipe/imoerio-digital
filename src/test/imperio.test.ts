import { describe, expect, it } from "vitest";
import { filterProjects, safeCategory, projects, brand, type Project } from "@/lib/imperio";
const examples: Project[] = [
  { id: "a", title: "Test fixture A", category: "Posts", image: "test-a", description: "test" },
  { id: "b", title: "Test fixture B", category: "Vídeos", image: "test-b", description: "test" },
];
describe("Portfolio rules", () => {
  it("shows all supplied records in Todos", () =>
    expect(filterProjects(examples, "Todos")).toEqual(examples));
  it("shows only the selected category", () =>
    expect(filterProjects(examples, "Posts").map((p) => p.id)).toEqual(["a"]));
  it("never fabricates unavailable work", () =>
    expect(filterProjects(projects, "Vídeos")).toEqual([]));
  it("handles an unknown category safely", () => expect(safeCategory("unknown")).toBe("Todos"));
});

it("uses the owner’s supplied WhatsApp number for quotes", () => { expect(brand.whatsapp).toBe("https://wa.me/5531998786967"); });
