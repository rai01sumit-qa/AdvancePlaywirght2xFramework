/**
 * Flaky test analyzer.
 * Placeholder implementation - computes simple build-vs-build status
 * diffs without calling any LLM.
 */

export interface BuildSummary {
    runId: string;
    tests: Record<string, string>;
}

export interface FlakyResult {
    counts: { flaky: number; failing: number; total: number };
    flaky: string[];
    summary?: string;
}

export async function analyzeFlaky(
    prev: BuildSummary,
    curr: BuildSummary,
    _useAi: boolean,
): Promise<FlakyResult> {
    const total = new Set([...Object.keys(prev.tests), ...Object.keys(curr.tests)]).size;
    const flaky: string[] = [];

    for (const title of Object.keys(prev.tests)) {
        if (curr.tests[title] && prev.tests[title] !== curr.tests[title]) {
            flaky.push(title);
        }
    }

    const failing = Object.values(curr.tests).filter(
        (status) => status === 'failed' || status === 'timedOut',
    ).length;

    return {
        counts: { flaky: flaky.length, failing, total },
        flaky,
    };
}
