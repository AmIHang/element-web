/*
Copyright 2026 amy

SPDX-License-Identifier: AGPL-3.0-only OR GPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE files in the repository root for full details.
*/

import { expect, describe, it, beforeEach, vi } from "vitest";
import { fs as memfs, vol } from "memfs";

import { moveDataOfFormerName } from "./former-name.js";

vi.mock("node:fs", () => ({ default: memfs }));

beforeEach(() => {
    vol.reset();
});

describe("moveDataOfFormerName", () => {
    it("renames the folders of the former name in every parent folder", () => {
        vol.fromJSON({
            "/roaming/Element Pilot/config.json": "{}",
            "/local/Element Pilot/agent/agent.json": "{}",
            "/docs/Element Pilot/contacts/@bob%3Aexample.org.md": "hi",
        });

        moveDataOfFormerName("Element Pilot", "Unbranded Pilot", ["/roaming", "/local", undefined, "/docs"]);

        expect(vol.toJSON()).toEqual({
            "/roaming/Unbranded Pilot/config.json": "{}",
            "/local/Unbranded Pilot/agent/agent.json": "{}",
            "/docs/Unbranded Pilot/contacts/@bob%3Aexample.org.md": "hi",
        });
    });

    it("keeps a folder of the current name and leaves the former one alone", () => {
        vol.fromJSON({
            "/roaming/Element Pilot/config.json": "old",
            "/roaming/Unbranded Pilot/config.json": "new",
        });

        moveDataOfFormerName("Element Pilot", "Unbranded Pilot", ["/roaming"]);

        expect(vol.toJSON()).toEqual({
            "/roaming/Element Pilot/config.json": "old",
            "/roaming/Unbranded Pilot/config.json": "new",
        });
    });

    it("does nothing when there is no folder of the former name", () => {
        vol.fromJSON({ "/roaming/Other/config.json": "{}" });

        moveDataOfFormerName("Element Pilot", "Unbranded Pilot", ["/roaming"]);

        expect(vol.toJSON()).toEqual({ "/roaming/Other/config.json": "{}" });
    });
});
