import { createServerFn } from "@tanstack/react-start";

import { eventEnquirySchema } from "./site-data";
import { insertEventEnquiry } from "./event-enquiries.server";

export const saveEventEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => eventEnquirySchema.parse(input))
  .handler(async ({ data }) => insertEventEnquiry(data));
