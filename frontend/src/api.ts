import type { AppType } from "@backend/index"
import { hc } from "hono/client"

export const client = hc<AppType>("http://localhost:3000")
