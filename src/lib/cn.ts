export const cn = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

/** Documentation helper: forces a visual state in Storybook (real components use real :hover / :focus). */
export type PreviewState = 'hover' | 'focus' | 'pressed';
