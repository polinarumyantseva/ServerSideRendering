import { z } from 'zod';

export const CreateEventSchema = z.object({
	title: z.string().min(1),
	description: z.string().optional(),
	date: z.string().min(1),
});

export type CreateEventSchema = z.infer<typeof CreateEventSchema>;

export const JoinEventSchema = z.object({
	id: z.number().int().positive(),
});

export const UpdateEventSchema = CreateEventSchema.extend({
	id: z.number().int().positive(),
});

export type UpdateEventSchema = z.infer<typeof UpdateEventSchema>;
