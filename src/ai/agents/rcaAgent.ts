/**
 * Root Cause Analysis agent.
 * Placeholder implementation - returns a deterministic verdict without
 * calling any LLM. Replace with a real LLM-backed analysis if desired.
 */

export interface RcaVerdict {
    severity: 'low' | 'medium' | 'high' | 'critical';
    priority: 'P0' | 'P1' | 'P2' | 'P3';
    rootCause: string;
    fixes: string[];
}

export interface FailureInput {
    title: string;
    file: string;
    error: string;
    stack?: string;
}

export async function analyzeFailure(_input: FailureInput): Promise<RcaVerdict> {
    return {
        severity: 'medium',
        priority: 'P1',
        rootCause: 'The test failed during execution - see the error details in the report.',
        fixes: [
            'Review the error message and stack trace for the failing step.',
            'Verify the application state and test data used by the test.',
        ],
    };
}
