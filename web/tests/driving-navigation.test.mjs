import assert from "node:assert/strict";
import test from "node:test";
import { k5OnYourOwnTask } from "../src/lib/lessons/driving/k5.ts";
import { sixToTwelveOnYourOwnTask } from "../src/lib/lessons/driving/sixToTwelve.ts";
import { uniOnYourOwnTask } from "../src/lib/lessons/driving/uni.ts";

for (const [track, finalTask, taskThree] of [
	["k-5", k5OnYourOwnTask, "what-you-should-notice"],
	["6-12", sixToTwelveOnYourOwnTask, "twist-and-velocity"],
	["uni", uniOnYourOwnTask, "ros2-pipeline"],
]) {
	test(`${track}: Back from On your own returns to Task 3`, () => {
		assert.equal(finalTask.leftNav.href, `/hub/lesson/driving/${track}/${taskThree}`);
	});
}
