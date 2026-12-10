'use client';
import { Button } from '@/components/ui/button';
import PageTitle from '@/components/ui/page-title';
import usersGlobalStore, {
	IUsersGlobalStore,
} from '@/global-store/users-store';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';

function AccountPage() {
	const { user } = usersGlobalStore() as IUsersGlobalStore;

	return (
		<div>
			<PageTitle title={`Welcome, ${user?.name}`} />

			<div className='mt-7 flex max-w-2xl flex-col gap-5 rounded-2xl border border-emerald-100 bg-linear-to-br from-emerald-50 to-white p-6 shadow-sm'>
				<div className='flex items-start gap-4'>
					<div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100'>
						<Sparkles size={20} className='text-emerald-600' />
					</div>
					<div>
						<h2 className='font-bold text-gray-900'>No active subscription</h2>
						<p className='mt-1 text-sm leading-relaxed text-gray-600'>
							You don&apos;t have any active subscription at the moment. Please
							subscribe to enjoy our services.
						</p>
					</div>
				</div>

				<Button
					size='lg'
					className='h-10 w-max bg-emerald-600 px-5 font-semibold text-white hover:bg-emerald-500'
					nativeButton={false}
					render={<Link href='/account/user/purchase-plan' />}
				>
					View Subscription Plans
				</Button>
			</div>
		</div>
	);
}

export default AccountPage;
