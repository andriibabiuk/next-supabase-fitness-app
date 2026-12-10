import ClientUserButton from '@/components/client-user-button';
import { currentUser } from '@clerk/nextjs/server';
import { Suspense } from 'react';

async function AccountDetails() {
	const user = await currentUser();

	const name = [user?.firstName, user?.lastName].filter(Boolean).join(' ');
	const email = user?.primaryEmailAddress?.emailAddress;
	const clerkUserId = user?.id;
	return (
		<>
			<ClientUserButton />

			<h1>Clerk User Name : {name || '—'}</h1>
			<h1>Clerk User Email : {email ?? '—'}</h1>

			<h1>Clerk User ID : {clerkUserId}</h1>
		</>
	);
}

function AccountPage() {
	return (
		<div className='p-5'>
			<h1>Account Page</h1>
			<Suspense fallback={<p>Loading account…</p>}>
				<AccountDetails />
			</Suspense>
		</div>
	);
}

export default AccountPage;
