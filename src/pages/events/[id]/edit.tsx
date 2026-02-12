import { CreateEventForm } from '@/features/create-event';
import { CreateEventSchema, trpc } from '@/shared/api';
import { useRouter } from 'next/router';

export default function EditEvent() {
	const router = useRouter();
	const id = Number(router.query.id);

	const { data, isLoading } = trpc.event.findUnique.useQuery(
		{ id },
		{
			enabled: !Number.isNaN(id),
		}
	);

	const { mutate } = trpc.event.update.useMutation({
		onSuccess: (data) => {
			router.push(`/events/${data.id}`);
		},
	});

	const handleSubmit = (formData: CreateEventSchema) => {
		if (Number.isNaN(id)) return;

		mutate({
			id,
			...formData,
		});
	};

	if (isLoading) {
		return 'Loading...';
	}

	if (!data) {
		return 'No data';
	}

	return (
		<CreateEventForm
			onSubmit={handleSubmit}
			initialValues={{
				title: data.title,
				description: data.description ?? undefined,
				date: data.date.toISOString().slice(0, 10),
			}}
			isEdit
		/>
	);
}
