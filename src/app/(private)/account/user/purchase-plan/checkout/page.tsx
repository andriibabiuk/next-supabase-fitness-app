'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import PageTitle from '@/components/ui/page-title';
import {
	IPlansGlobalStore,
	plansGlobalStore,
} from '@/global-store/plans-store';
import dayjs from 'dayjs';
import { CalendarDays, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import React, { useMemo } from 'react';

function ChecoutPage() {
	const { selectedPaymentPlan } = plansGlobalStore() as IPlansGlobalStore;
	const [startDate, setStartDate] = React.useState(
		dayjs().format('YYYY-MM-DD'),
	);

	const renderProperty = (key: string, value: any) => {
		try {
			return (
				<div className='flex items-center justify-between gap-4 py-3'>
					<span className='text-sm text-gray-500'>{key}</span>
					<span className='text-sm font-semibold text-gray-900'>{value}</span>
				</div>
			);
		} catch (error) {
			return <></>;
		}
	};

	const endDate = useMemo(() => {
		return dayjs(startDate)
			.add(selectedPaymentPlan?.paymentPlan?.duration, 'day')
			.format('YYYY-MM-DD');
	}, [startDate]);

	return (
		<div>
			<PageTitle title='Checkout' />

			{selectedPaymentPlan && (
				<div className='mt-7 max-w-lg rounded-2xl border border-gray-200 bg-white shadow-sm'>
					<div className='flex items-center gap-3 border-b border-gray-100 p-5'>
						<div className='flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50'>
							<ShoppingCart size={18} className='text-emerald-600' />
						</div>
						<div>
							<h2 className='font-bold text-gray-900'>
								{selectedPaymentPlan?.mainPlan?.name}
							</h2>
							<p className='text-xs text-gray-500'>
								{selectedPaymentPlan?.paymentPlan?.planName} subscription
							</p>
						</div>
					</div>

					<div className='divide-y divide-gray-100 px-5'>
						{renderProperty(
							'Duration',
							selectedPaymentPlan?.paymentPlan?.duration + ' days',
						)}
						{renderProperty(
							'Start Date',
							<Input
								value={startDate}
								onChange={(e) => setStartDate(e.target.value)}
								type='date'
								className='h-9 w-40 rounded-lg border-gray-200 bg-white'
							/>,
						)}

						{startDate &&
							renderProperty(
								'End Date',
								<span className='flex items-center gap-1.5'>
									<CalendarDays size={14} className='text-gray-400' />
									{dayjs(endDate).format('MMM DD, YYYY')}
								</span>,
							)}
					</div>

					<div className='rounded-b-2xl border-t border-gray-100 bg-gray-50 p-5'>
						<div className='flex items-baseline justify-between'>
							<span className='text-sm font-medium text-gray-600'>Total</span>
							<span className='text-2xl font-extrabold text-emerald-600'>
								${selectedPaymentPlan?.paymentPlan?.price}
							</span>
						</div>

						<Button
							size='lg'
							className='mt-5 h-11 w-full bg-emerald-600 font-semibold text-white hover:bg-emerald-500'
						>
							Pay Now
						</Button>
					</div>
				</div>
			)}

			{!selectedPaymentPlan && (
				<div className='mt-7 flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center'>
					<ShoppingCart size={32} className='text-gray-300' />
					<p className='text-sm text-gray-500'>Please select a payment plan</p>
					<Button
						variant='outline'
						nativeButton={false}
						render={<Link href='/account/user/purchase-plan' />}
					>
						View Plans
					</Button>
				</div>
			)}
		</div>
	);
}

export default ChecoutPage;
