import { UserButton } from '@clerk/nextjs';
function AccountPage() {
	return (
		<div className='p-5'>
			<h1>Account Page</h1>
			<UserButton fallback='/' />
		</div>
	);
}

export default AccountPage;
