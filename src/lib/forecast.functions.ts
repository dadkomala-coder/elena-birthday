import { createServerFn } from "@tanstack/react-start";

import { hopesSchema } from "./forecast";
import { createForecast } from "./forecast.server";

export const getBirthdayForecast = createServerFn({ method: "POST" })
  .inputValidator((d) => hopesSchema.parse(d))
  .handler(async ({ data }) => createForecast(data.hopes));
