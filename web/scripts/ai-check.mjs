// Checks that the Claude API key in .env.local works, with one very small request (a few tokens).
// Run:  npm run ai:check
import Anthropic from "@anthropic-ai/sdk";

const model = process.env.CLAUDE_MODEL ?? "claude-opus-5-5";
if (!process.env.ANTHROPIC_API_KEY) {
  console.error("✗ ANTHROPIC_API_KEY is not set. Put it in web/.env.local (see .env.example).");
  process.exit(1);
}

const client = new Anthropic();
try {
  const msg = await client.messages.create({
    model,
    max_tokens: 50,
    output_config: { effort: "low" },
    messages: [{ role: "user", content: "Reply with exactly: მზადაა / ready / готово" }],
  });
  const text = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  console.log(`✓ The key works. Model: ${msg.model}`);
  console.log(`  Answer: ${text.trim()}`);
  console.log(`  Tokens: ${msg.usage.input_tokens} in / ${msg.usage.output_tokens} out`);
} catch (e) {
  if (e instanceof Anthropic.AuthenticationError) console.error("✗ The key was rejected (401). Check that it was copied completely.");
  else if (e instanceof Anthropic.PermissionDeniedError) console.error("✗ The key has no access to this model or the account has no credit (403).");
  else if (e instanceof Anthropic.NotFoundError) console.error(`✗ Model "${model}" was not found (404).`);
  else if (e instanceof Anthropic.RateLimitError) console.error("✗ Rate limit (429). Wait a minute and try again.");
  else if (e instanceof Anthropic.APIError) console.error(`✗ API error ${e.status}: ${e.message}`);
  else console.error("✗ Could not reach the API:", e instanceof Error ? e.message : e);
  process.exit(1);
}
