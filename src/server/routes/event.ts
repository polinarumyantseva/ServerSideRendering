import { CreateEventSchema, JoinEventSchema, UpdateEventSchema } from '@/shared/api';
import { dateToUTC } from '@/shared/utils/date';
import { prisma } from '../db';
import { isAuth, procedure, router } from '../trpc';
import { z } from 'zod';
import { TRPCError } from '@trpc/server';

export const eventRouter = router({
	findMany: procedure.query(async ({ ctx: { user } }) => {
		const events = await prisma.event.findMany({
			include: {
				participations: true,
			},
		});

		return events.map(({ participations, ...event }) => ({
			...event,
			isJoined: participations.some(({ userId }) => userId === user?.id),
		}));
	}),
	findUnique: procedure
		.input(
			z.object({
				id: z.number(),
			})
		)
		.use(isAuth)
		.query(async ({ input, ctx: { user } }) => {
			const event = await prisma.event.findUnique({
				where: input,
				select: {
					id: true,
					title: true,
					description: true,
					date: true,
					authorId: true,
					participations: {
						select: {
							user: {
								select: {
									name: true,
								},
							},
						},
					},
				},
			});

			if (!event) {
				return null;
			}

			const { authorId, ...rest } = event;

			return {
				...rest,
				isOwner: user?.id === authorId,
			};
		}),
	create: procedure
		.input(CreateEventSchema)
		.use(isAuth)
		.mutation(({ input, ctx: { user } }) => {
			return prisma.event.create({
				data: {
					authorId: user.id,
					title: input.title,
					description: input.description,
					date: dateToUTC(input.date),
				},
			});
		}),
	join: procedure
		.input(JoinEventSchema)
		.use(isAuth)
		.mutation(({ input, ctx: { user } }) => {
			return prisma.participation.create({
				data: {
					eventId: input.id,
					userId: user.id,
				},
			});
		}),
	leave: procedure
		.input(JoinEventSchema)
		.use(isAuth)
		.mutation(({ input, ctx: { user } }) => {
			return prisma.participation.deleteMany({
				where: {
					eventId: input.id,
					userId: user.id,
				},
			});
		}),
	update: procedure
		.input(UpdateEventSchema)
		.use(isAuth)
		.mutation(async ({ input: { id, ...data }, ctx: { user } }) => {
			const event = await prisma.event.findUnique({
				where: { id },
				select: {
					authorId: true,
				},
			});

			if (!event || event.authorId !== user.id) {
				throw new TRPCError({ code: 'FORBIDDEN' });
			}

			return prisma.event.update({
				where: { id },
				data: {
					title: data.title,
					description: data.description,
					date: dateToUTC(data.date),
				},
			});
		}),
});
