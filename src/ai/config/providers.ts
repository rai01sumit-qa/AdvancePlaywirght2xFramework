/**
 * AI provider configuration.
 * Returns whether an LLM API key is configured. When no key is present,
 * the reporter skips AI-powered RCA and flaky analysis entirely.
 */
export function hasApiKey(): boolean {
    return Boolean(process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY);
}
