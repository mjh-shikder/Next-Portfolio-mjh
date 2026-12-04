import test from "node:test";
import assert from "node:assert/strict";

import { POST } from "../src/app/api/contact/route.js";

function makeRequest(body, ip = "198.51.100.10") {
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-real-ip": ip,
    },
    body: JSON.stringify(body),
  });
}

test("POST /api/contact reads process.env cleanly when email config is absent", async () => {
  const response = await POST(
    makeRequest(
      {
        name: "Test User",
        email: "test@example.com",
        projectType: "AI-Powered Web App",
        message: "This is a valid test inquiry message over twenty chars.",
      },
      "198.51.100.11"
    )
  );

  const payload = await response.json();
  assert.equal(response.status, 500);
  assert.equal(payload.success, false);
  assert.equal(payload.error, "Email service is not configured on the server.");
});

test("POST /api/contact accepts honeypot quietly and rejects invalid payloads", async () => {
  const spamRes = await POST(
    makeRequest({ website: "https://spam.example" }, "198.51.100.12")
  );
  assert.equal(spamRes.status, 200);
  assert.deepEqual(await spamRes.json(), { success: true });

  const invalidRes = await POST(
    makeRequest(
      {
        name: "Test",
        email: "invalid-email",
        projectType: "Other",
        message: "Too short",
      },
      "198.51.100.13"
    )
  );
  assert.equal(invalidRes.status, 400);
  const invalidPayload = await invalidRes.json();
  assert.equal(invalidPayload.success, false);
});
