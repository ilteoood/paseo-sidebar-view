import assert from "node:assert/strict";
import test from "node:test";
import {
  buildProjectSettingsDeepLink,
  buildProjectSettingsRoute,
} from "./project-settings-link.ts";

test("encodes the project settings route segments", () => {
  assert.equal(
    buildProjectSettingsRoute({ hostId: "host/one", id: "project two" }),
    "/settings/hosts/host%2Fone/projects/project%20two",
  );
});

test("builds the mobile deep link for the project settings route", () => {
  assert.equal(
    buildProjectSettingsDeepLink({ hostId: "host-1", id: "project-1" }),
    "paseo://settings/hosts/host-1/projects/project-1",
  );
});
