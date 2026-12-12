import { env, exports } from "cloudflare:workers";
import { beforeAll, describe, expect, test } from "vitest";

describe("Call API", () => {
  beforeAll(async () => {
    await env.DB.prepare(
      "INSERT INTO Locations (name, lat, lng) VALUES (?, ?, ?)",
    )
      .bind("Himeji Castle", "34.8394324", "134.693894")
      .run();
  });

  test("GET /api/locations", async () => {
    const res = await exports.default!.fetch("http://localhost/api/locations");
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toMatchObject([
      { id: 1, name: "Himeji Castle", lat: "34.8394324", lng: "134.693894" },
    ]);
  });

  test("DELETE /api/locations/:id", async () => {
    const res = await exports.default!.fetch(
      "http://localhost/api/locations/1",
      { method: "DELETE" },
    );
    expect(res.status).toBe(204);
    expect(await res.text()).toBe("");
  });
});
