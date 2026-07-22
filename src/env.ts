import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  client: {
    NEXT_PUBLIC_TS_HOST: z.url(),
    NEXT_PUBLIC_LB_HOME: z.uuid(),
    NEXT_PUBLIC_LB_DETAILED: z.uuid(),
    NEXT_PUBLIC_CLICK_ANSWER: z.uuid(),
  },
  runtimeEnv: {
    NEXT_PUBLIC_TS_HOST: process.env.NEXT_PUBLIC_TS_HOST,
    NEXT_PUBLIC_LB_HOME: process.env.NEXT_PUBLIC_LB_HOME,
    NEXT_PUBLIC_LB_DETAILED: process.env.NEXT_PUBLIC_LB_DETAILED,
    NEXT_PUBLIC_CLICK_ANSWER: process.env.NEXT_PUBLIC_CLICK_ANSWER,
  },
});
