import { type BatchRecord, batchRecordSchema, normalizeBatchRecord } from "@shared/batches";
import {
  type NoChecksRecord,
  noChecksRecordSchema,
  type ReviewGateRecord,
  reviewGateRecordSchema,
} from "@shared/repos";

/** Whether the project's merges need a review; a garbled value reads as nothing said, so pull requests open ready. */
export function reviewGateOf(json: string): { reviewGate?: ReviewGateRecord } {
  try {
    const parsed = reviewGateRecordSchema.safeParse(JSON.parse(json));
    return parsed.success ? { reviewGate: parsed.data } : {};
  } catch {
    return {};
  }
}

/** The record that the project runs no checks; a garbled value reads as none, so checks hold. */
export function noChecksOf(json: string): { noChecks?: NoChecksRecord } {
  try {
    const parsed = noChecksRecordSchema.safeParse(JSON.parse(json));
    return parsed.success ? { noChecks: parsed.data } : {};
  } catch {
    return {};
  }
}

/** The saved line and open batch; a garbled value reads as none. */
export function batchOf(json: string): { batch?: BatchRecord } {
  try {
    const parsed = batchRecordSchema.safeParse(JSON.parse(json));
    return parsed.success ? { batch: normalizeBatchRecord(parsed.data) } : {};
  } catch {
    return {};
  }
}
