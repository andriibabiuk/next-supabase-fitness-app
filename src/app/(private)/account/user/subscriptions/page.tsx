'use client';
import { getAllSubscriptionsOfUser } from '@/actions/subscriptions';
import { Button } from '@/components/ui/button';
import PageTitle from '@/components/ui/page-title';
import usersGlobalStore, {
	IUsersGlobalStore,
} from '@/global-store/users-store';
import { ISubscription } from '@/interfaces';
import React, { useEffect } from 'react';
import toast from 'react-hot-toast';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import dayjs from 'dayjs';
import Spinner from '@/components/ui/spinner';
import { Receipt } from 'lucide-react';
import Link from 'next/link';

function UserSubscriptionsPage() {
	const [subscriptions, setSubscriptions] = React.useState<ISubscription[]>([]);
	const [loading, setLoading] = React.useState<boolean>(true);
	const { user } = usersGlobalStore() as IUsersGlobalStore;

	const getData = async () => {
		try {
			setLoading(true);
			const response: any = await getAllSubscriptionsOfUser(user?.id!);
			if (!response.success) {
				throw new Error(response.message);
			}
			setSubscriptions(response.data);
		} catch (error: any) {
			toast.error(error.message);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (user) getData();
	}, [user]);

	const columns = [
		'Subscription ID',
		'Purchase Date',
		'Start Date',
		'End Date',
		'Plan',
		'Amount',
		'Status',
		'Payment Id',
	];

	return (
		<div>
			<PageTitle title='My Subscriptions' />

			{loading && <Spinner parentHeight='150px' />}

			{!subscriptions.length && !loading && (
				<div className='mt-7 flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center'>
					<Receipt size={32} className='text-gray-300' />
					<p className='text-sm text-gray-500'>
						You don&apos;t have any subscription at the moment.
					</p>
					<Button
						variant='outline'
						nativeButton={false}
						render={<Link href='/account/user/purchase-plan' />}
					>
						View Plans
					</Button>
				</div>
			)}

			{subscriptions.length > 0 && !loading && (
				<div className='mt-7 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
					<Table>
						<TableHeader>
							<TableRow className='bg-gray-50 hover:bg-gray-50'>
								{columns.map((column) => (
									<TableHead
										className='h-11 px-4 text-xs font-semibold uppercase tracking-wide text-gray-500'
										key={column}
									>
										{column}
									</TableHead>
								))}
							</TableRow>
						</TableHeader>
						<TableBody>
							{subscriptions.map((item) => {
								const isActive = !dayjs(item.end_date).isBefore(
									dayjs(),
									'day',
								);
								return (
									<TableRow key={item.id}>
										<TableCell className='px-4 py-3 text-gray-500'>
											#{item.id}
										</TableCell>
										<TableCell className='px-4'>
											{dayjs(item.created_at).format('MMM DD, YYYY')}
										</TableCell>
										<TableCell className='px-4'>
											{dayjs(item.start_date).format('MMM DD, YYYY')}
										</TableCell>
										<TableCell className='px-4'>
											{dayjs(item.end_date).format('MMM DD, YYYY')}
										</TableCell>
										<TableCell className='px-4 font-semibold text-gray-900'>
											{item.plan?.name}
										</TableCell>
										<TableCell className='px-4 font-semibold text-emerald-600'>
											$ {item.amount}
										</TableCell>
										<TableCell className='px-4'>
											<span
												className={`rounded-full px-2.5 py-1 text-xs font-medium ${
													isActive
														? 'bg-emerald-50 text-emerald-700'
														: 'bg-gray-100 text-gray-500'
												}`}
											>
												{isActive ? 'Active' : 'Expired'}
											</span>
										</TableCell>
										<TableCell className='px-4 font-mono text-xs text-gray-500'>
											{item.payment_id}
										</TableCell>
									</TableRow>
								);
							})}
						</TableBody>
					</Table>
				</div>
			)}
		</div>
	);
}

export default UserSubscriptionsPage;
