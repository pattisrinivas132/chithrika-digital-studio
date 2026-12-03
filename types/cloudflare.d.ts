interface StudioStatement {
  bind(...values: (string | number | null)[]): StudioStatement;
  all<T>(): Promise<{ results: T[] }>;
  first<T>(): Promise<T | null>;
  run(): Promise<{ meta: { changes: number } }>;
}

interface CloudflareEnv {
  STUDIO_DB: { prepare(sql: string): StudioStatement };
}
