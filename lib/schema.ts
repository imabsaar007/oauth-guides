import { z } from 'zod';
export const ConfidenceSchema = z.enum(['tested', 'docs', 'inferred', 'unknown']);
export const DifficultySchema = z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]);
export const StepSchema = z.object({ title: z.string(), description: z.string(), source: z.string().url().optional() }).strict();
export const EvidenceSchema = z.object({ claim: z.string(), source_url: z.string().url().optional(), confidence: ConfidenceSchema }).strict();
export const GuideSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), app_name: z.string(), category: z.string(), auth_type: z.string(),
  difficulty: DifficultySchema, difficulty_reason: z.string(), setup_time_estimate: z.string(), approval_time_estimate: z.string(), cost: z.string(),
  requirements: z.array(z.string()), steps: z.array(StepSchema), gotchas: z.array(z.string()), agent_can_do: z.array(z.string()), human_must_do: z.array(z.string()), evidence: z.array(EvidenceSchema),
  managed_alternative: z.object({ relevant: z.boolean(), notes: z.string() }).strict(),
  validation_status: z.string().optional(),
  last_researched: z.string().refine(v => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0,10) === v || z.string().datetime({offset:true}).safeParse(v).success, 'Expected ISO date or datetime')
}).strict();
export type Guide = z.infer<typeof GuideSchema>;
export type Confidence = z.infer<typeof ConfidenceSchema>;
export type Difficulty = z.infer<typeof DifficultySchema>;
export type GuideStep = z.infer<typeof StepSchema>;
export type Evidence = z.infer<typeof EvidenceSchema>;
