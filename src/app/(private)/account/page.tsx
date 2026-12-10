'use client';
import { Button } from '@/components/ui/button';
import PageTitle from '@/components/ui/page-title';
import usersGlobalStore, {
	IUsersGlobalStore,
} from '@/global-store/users-store';
import dayjs from 'dayjs';
import { BadgeCheck, Sparkles } from 'lucide-react';
import Link from 'next/link';
import AdminDashboard from './_components/admin-dashboard';

function AccountPage() {
	const { user, currentSubscription } =
		usersGlobalStore() as IUsersGlobalStore;

	const renderProperty = (label: string, value: any) => (
		<div className='flex items-center justify-between gap-4 py-2.5'>
			<p className='text-sm text-gray-500'>{label}</p>
			<p className='truncate text-sm font-semibold text-gray-900'>{value}</p>
		</div>
	);

	const daysLeft = currentSubscription
		? Math.max(
				dayjs(currentSubscription.end_date).diff(dayjs().startOf('day'), 'day'),
				0,
			)
		: 0;

	if (user?.is_admin) {
		return (
			<div className='flex flex-col gap-7'>
				<PageTitle title={`Welcome, ${user?.name}`} />
				<AdminDashboard />
			</div>
		);
	}

	return (
		<div>
			<PageTitle title={`Welcome, ${user?.name}`} />

			{!currentSubscription && (
				<div className='mt-7 flex max-w-2xl flex-col gap-5 rounded-2xl border border-emerald-100 bg-linear-to-br from-emerald-50 to-white p-6 shadow-sm'>
					<div className='flex items-start gap-4'>
						<div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100'>
							<Sparkles size={20} className='text-emerald-600' />
						</div>
						<div>
							<h2 className='font-bold text-gray-900'>
								No active subscription
							</h2>
							<p className='mt-1 text-sm leading-relaxed text-gray-600'>
								You don&apos;t have any active subscription at the moment.
								Please subscribe to enjoy our services.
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
			)}

			{currentSubscription && (
				<div className='mt-7 max-w-lg rounded-2xl border border-gray-200 bg-white shadow-sm'>
					<div className='flex items-center justify-between gap-4 rounded-t-2xl bg-linear-to-br from-emerald-600 to-emerald-500 p-5 text-white'>
						<div className='flex items-center gap-3'>
							<div className='flex h-10 w-10 items-center justify-center rounded-full bg-white/20'>
								<BadgeCheck size={20} />
							</div>
							<div>
								<p className='text-xs text-emerald-100'>
									Your Current Subscription
								</p>
								<h2 className='text-lg font-bold'>
									{currentSubscription?.plan?.name}
								</h2>
							</div>
						</div>
						<div className='text-right'>
							<p className='text-2xl font-extrabold'>{daysLeft}</p>
							<p className='text-xs text-emerald-100'>days left</p>
						</div>
					</div>

					<div className='divide-y divide-gray-100 px-5 py-2'>
						{renderProperty('Subscription ID', currentSubscription?.id)}
						{renderProperty(
							'Purchased On',
							dayjs(currentSubscription?.created_at).format('MMM DD, YYYY'),
						)}
						{renderProperty(
							'Start Date',
							dayjs(currentSubscription?.start_date).format('MMM DD, YYYY'),
						)}
						{renderProperty(
							'End Date',
							dayjs(currentSubscription?.end_date).format('MMM DD, YYYY'),
						)}
						{renderProperty(
							'Total Duration',
							currentSubscription?.total_duration + ' days',
						)}
						{renderProperty('Amount', '$' + currentSubscription?.amount)}
						{renderProperty('Payment Id', currentSubscription?.payment_id)}
					</div>
				</div>
			)}
		</div>
	);
}

export default AccountPage;
