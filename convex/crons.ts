import { cronJobs } from "convex/server";

import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval(
  "grant_free_credits_no_plan",
  { hours: 1 },
  internal.credits.grantFreeCreditsForNoPlan,
);

crons.interval(
  "auto_finish_inactive_repairs",
  { hours: 6 },
  internal.chatHistory.autoFinishInactiveThreads,
  {},
);

export default crons;
