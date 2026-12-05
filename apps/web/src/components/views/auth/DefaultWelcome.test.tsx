/*
Copyright 2026 amy

SPDX-License-Identifier: AGPL-3.0-only OR GPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE files in the repository root for full details.
*/

// @vitest-environment happy-dom

import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { render, screen } from "test-utils-rtl";
import { mkServerConfig } from "test-utils";

import DefaultWelcome from "./DefaultWelcome";
import SdkConfig from "../../../SdkConfig";

describe("<DefaultWelcome />", () => {
    afterEach(() => {
        SdkConfig.reset();
    });

    const renderWelcome = (): void => {
        render(<DefaultWelcome serverConfig={mkServerConfig("https://matrix.example.org", "https://vector.im")} />);
    };

    it("shows the tagline from the config for a brand other than Element", () => {
        SdkConfig.put({ brand: "Unbranded Pilot", branding: { welcome_tagline: "Now free of trade marks." } });
        renderWelcome();

        expect(screen.getByRole("heading", { name: "Welcome to Unbranded Pilot" })).toBeInTheDocument();
        expect(screen.getByText("Now free of trade marks.")).toBeInTheDocument();
    });

    it("shows no tagline for a brand other than Element without one in the config", () => {
        SdkConfig.put({ brand: "Unbranded Pilot" });
        renderWelcome();

        expect(screen.queryByText("Supercharged for speed and simplicity.")).not.toBeInTheDocument();
    });

    it("keeps Element's own tagline for Element", () => {
        SdkConfig.put({ brand: "Element", branding: { welcome_tagline: "Not used" } });
        renderWelcome();

        expect(screen.getByText("Supercharged for speed and simplicity.")).toBeInTheDocument();
        expect(screen.queryByText("Not used")).not.toBeInTheDocument();
    });
});
