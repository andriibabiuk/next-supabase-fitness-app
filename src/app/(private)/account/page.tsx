import { Suspense } from 'react';

function AccountPage() {
	return (
		<div>
			<h1>Account Page</h1>
			<Suspense fallback={<p>Loading account…</p>}></Suspense>
		</div>
	);
}

export default AccountPage;
