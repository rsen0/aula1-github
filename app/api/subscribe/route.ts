import { guardForm, jsonFail, jsonOk, serviceUnavailable } from "@/lib/http";
import { getServiceClient } from "@/lib/supabase/admin";
import { cleanText, fieldErrorsFrom, subscribeFromForm } from "@/lib/validation";

const recorded = "Your email has been recorded for Insights updates. We do not send promotional mail.";

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonFail("The submission could not be read.", 400);
  }

  const blocked = guardForm(request, "subscribe", form);
  if (blocked) return blocked;

  const parsed = subscribeFromForm(form);
  if (!parsed.success) {
    return jsonFail("Check the highlighted fields.", 400, fieldErrorsFrom(parsed.error));
  }

  const supabase = getServiceClient();
  if (!supabase) return serviceUnavailable();

  const email = cleanText(parsed.data.email).toLowerCase();
  const { error } = await supabase.from("newsletter_subscribers").insert({
    email,
    source: parsed.data.source,
  });

  if (error) {
    if (error.code === "23505") return jsonOk(recorded);
    console.error("newsletter_subscribers insert failed", error.message);
    return jsonFail("Your subscription could not be recorded. Please try again later.", 500);
  }

  return jsonOk(recorded);
}
