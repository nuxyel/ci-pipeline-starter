import request from "supertest";
import { describe, expect, it } from "vitest";

import { createApp } from "../src/index.js";

describe("GET /", () => {
  it("returns the greeting payload", async () => {
    const response = await request(createApp()).get("/");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: "Hello from Express" });
  });
});
