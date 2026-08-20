/** Theme preference persisted for the user. */
export type ThemePreference = 'light' | 'dark' | 'system';

/** The colour scheme actually painted on screen. */
export type ResolvedTheme = 'light' | 'dark';

export interface ThemeOption {
  value: ThemePreference;
  label: string;
}
