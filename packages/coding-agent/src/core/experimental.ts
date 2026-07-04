export function areExperimentalFeaturesEnabled(): boolean {
	return process.env.LOOPHOLE_EXPERIMENTAL === "1";
}
