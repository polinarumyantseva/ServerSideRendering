import { useSession, signIn, signOut } from 'next-auth/react';
import Link from 'next/link';

export function Header() {
	const { data: session, status } = useSession();

	const handleLogin = () => {
		signIn();
	};

	return (
		<header className='border-b'>
			<div className='mx-auto flex max-w-4xl items-center justify-between px-4 py-4'>
				<Link href='/' className='flex items-center'>
					<span className='text-xl font-bold text-gray-900'>Result School</span>
				</Link>

				<div className='flex items-center gap-4'>
					{status === 'loading' ? (
						<div className='h-8 w-20 animate-pulse rounded bg-gray-200'></div>
					) : session ? (
						<>
							<span className='text-gray-700'>{session.user.name}</span>

							<Link
								href='/events/create'
								className='rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition-colors'
							>
								Создать событие
							</Link>

							<button
								onClick={() => signOut()}
								className='rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors'
							>
								Выйти
							</button>
						</>
					) : (
						<button
							onClick={handleLogin}
							className='rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors'
						>
							Войти
						</button>
					)}
				</div>
			</div>
		</header>
	);
}
