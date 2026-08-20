/**
 * Shared vocabulary for the design system. Component variants are derived
 * from these unions so tone/size naming never drifts between primitives.
 */

export type Tone = 'neutral' | 'brand' | 'success' | 'warning' | 'destructive' | 'info';

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type Side = 'top' | 'right' | 'bottom' | 'left';

export type Alignment = 'start' | 'center' | 'end';

/** Loading/settled state machine used by async surfaces. */
export type AsyncState = 'idle' | 'loading' | 'success' | 'error';

/** Breakpoint identifiers mirrored from the CSS token scale. */
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
