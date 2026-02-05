import Link from 'next/link';
import { RouterOutput } from '@/shared/api';

type EventDetailProps = NonNullable<RouterOutput['event']['findUnique']>;

export const EventDetail = ({ id, title, description, date, participations, isOwner }: EventDetailProps) => {
	return (
		<div>
			<div className='px-4 sm:px-0 flex items-center justify-between'>
				<h3 className='text-base font-semibold leading-7 text-gray-900'>Информация о событии</h3>
				{isOwner && (
					<Link
						href={`/events/${id}/edit`}
						className='inline-flex items-center rounded-md bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'
					>
						Редактировать
					</Link>
				)}
			</div>
			<div className='mt-6 border-t border-gray-100'>
				<dl className='divide-y divide-gray-100'>
					<div className='px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0'>
						<dt className='text-sm font-medium leading-6 text-gray-900'>Название</dt>
						<dd className='mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0'>{title}</dd>
					</div>
					<div className='px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0'>
						<dt className='text-sm font-medium leading-6 text-gray-900'>Описание</dt>
						<dd className='mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0'>{description}</dd>
					</div>
					<div className='px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0'>
						<dt className='text-sm font-medium leading-6 text-gray-900'>Дата проведения</dt>
						<dd className='mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0'>
							{date.toLocaleDateString()}
						</dd>
					</div>
					<div className='px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0'>
						<dt className='text-sm font-medium leading-6 text-gray-900'>Участники</dt>
						<dd className='mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0'>
							{participations.map(({ user }) => user.name).join(', ')}
						</dd>
					</div>
				</dl>
			</div>
		</div>
	);
};
