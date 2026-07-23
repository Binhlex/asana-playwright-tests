/**
 * Type definitions for the data-driven test suite.
 * Keeping these in one place gives us compile-time safety:
 * if a JSON entry is malformed, TypeScript flags it immediately.
 */

export interface Credentials {
  email: string;
  password: string;
}

export interface TaskTestCase {
  /** Unique test case identifier (used in the test title/report) */
  id: string;
  /** Project to open from the left sidebar, e.g. "Web Application" */
  project: string;
  /** Exact task card title to verify */
  task: string;
  /** Kanban column the task must appear in, e.g. "To Do" */
  column: string;
  /** Every tag listed here must be visible on the task card */
  tags: string[];
}

export interface TestData {
  credentials: Credentials;
  testCases: TaskTestCase[];
}
