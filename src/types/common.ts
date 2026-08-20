/**
 * Framework-agnostic primitives shared across every feature module.
 */

/** Marks a value that may not be present yet. */
export type Nullable<T> = T | null;
export type Maybe<T> = T | null | undefined;

/** Makes selected keys optional. */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/** Makes selected keys required. */
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

/** Recursively marks every property readonly. */
export type DeepReadonly<T> = { readonly [K in keyof T]: DeepReadonly<T[K]> };

/** Widened primitive union that still offers literal autocomplete. */
export type LooseAutocomplete<T extends string> = T | (string & {});

/** Any JSON-serialisable value. */
export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };

/** Discriminated result wrapper used by service boundaries. */
export type Result<TData, TError = Error> =
  { ok: true; data: TData } | { ok: false; error: TError };

/** Standard pagination envelope for future list endpoints. */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface Paginated<T> {
  items: T[];
  meta: PaginationMeta;
}

/** Sort direction shared by tables and queries. */
export type SortDirection = 'asc' | 'desc';

/** ISO-8601 timestamp string. */
export type IsoDateString = string;
