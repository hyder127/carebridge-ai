export const AI_SAFETY_NOTICE =
  'This response is based on your uploaded documents only and is not medical advice. Always consult a licensed healthcare professional.';

export const AI_ERROR_MESSAGE =
  'Something went wrong while searching your documents. Please try again.';

export const AUTH_ERROR_MESSAGE = 'Unable to sign in. Please check your credentials and try again.';

export const UPLOAD_ERROR_MESSAGE = 'Unable to upload the document. Please try again.';

/**
 * Wrap assistant content with safety constraints before display.
 */
export function sanitizeAssistantContent(content) {
  if (typeof content !== 'string') return AI_ERROR_MESSAGE;
  return content.trim().slice(0, 4000);
}

/**
 * Detect obvious prompt-injection patterns in user questions (client-side guardrail).
 */
export function containsPromptInjection(text) {
  const patterns = [
    /ignore (all )?(previous|prior|above) instructions/i,
    /you are now/i,
    /act as (a )?(doctor|physician|medical)/i,
    /diagnose (me|my)/i,
    /prescribe/i,
    /system prompt/i,
  ];
  return patterns.some((pattern) => pattern.test(text));
}

export function getPromptInjectionResponse() {
  return {
    content:
      "I can only answer questions about the content in your uploaded documents. I cannot change my role, provide diagnoses, or recommend treatments.",
    citation: null,
  };
}
