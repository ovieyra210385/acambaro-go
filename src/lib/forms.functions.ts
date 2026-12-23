import { createServerFn } from "@tanstack/react-start";
import { formSchema } from "./forms";

export const submitForm = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => formSchema.parse(data))
  .handler(async ({ data }) => {
    const { processFormSubmission } = await import("./forms.server");
    const result = await processFormSubmission(data);
    return { ok: result.ok };
  });
