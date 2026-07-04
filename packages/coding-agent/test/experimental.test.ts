import { afterEach, describe, expect, it } from "vitest";
import { areExperimentalFeaturesEnabled } from "../src/core/experimental.ts";

describe("areExperimentalFeaturesEnabled", () => {
	const originalPiExperimental = process.env.LOOPHOLE_EXPERIMENTAL;

	afterEach(() => {
		if (originalPiExperimental === undefined) {
			delete process.env.LOOPHOLE_EXPERIMENTAL;
		} else {
			process.env.LOOPHOLE_EXPERIMENTAL = originalPiExperimental;
		}
	});

	it("returns false when LOOPHOLE_EXPERIMENTAL is unset", () => {
		delete process.env.LOOPHOLE_EXPERIMENTAL;

		expect(areExperimentalFeaturesEnabled()).toBe(false);
	});

	it("returns false when LOOPHOLE_EXPERIMENTAL is empty", () => {
		process.env.LOOPHOLE_EXPERIMENTAL = "";

		expect(areExperimentalFeaturesEnabled()).toBe(false);
	});

	it("returns true when LOOPHOLE_EXPERIMENTAL is set to 1", () => {
		process.env.LOOPHOLE_EXPERIMENTAL = "1";

		expect(areExperimentalFeaturesEnabled()).toBe(true);
	});

	it("returns false when LOOPHOLE_EXPERIMENTAL is set to 0", () => {
		process.env.LOOPHOLE_EXPERIMENTAL = "0";

		expect(areExperimentalFeaturesEnabled()).toBe(false);
	});

	it("returns false when LOOPHOLE_EXPERIMENTAL is set to a non-1 value", () => {
		process.env.LOOPHOLE_EXPERIMENTAL = "true";

		expect(areExperimentalFeaturesEnabled()).toBe(false);
	});
});
