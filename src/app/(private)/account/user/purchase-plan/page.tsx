'use client';
import { getAllPlans } from '@/actions/plans';
import { Button } from '@/components/ui/button';
import PageTitle from '@/components/ui/page-title';
import Spinner from '@/components/ui/spinner';
import {
	IPlansGlobalStore,
	plansGlobalStore,
} from '@/global-store/plans-store';
import { IPlan } from '@/interfaces';
import { Check, Dumbbell } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react';
import toast from 'react-hot-toast';

function PurchasePlanPage() {
	const { selectedPaymentPlan, setSelectedPaymentPlan } =
		plansGlobalStore() as IPlansGlobalStore;
	const [plans, setPlans] = React.useState([]);
	const [loading, setLoading] = React.useState(true);
	const router = useRouter();

	const fetchData = async () => {
		try {
			setLoading(true);
			const response: any = await getAllPlans();
			if (!response.success) {
				throw new Error(response.message);
			}
			setPlans(response.data);
		} catch (error) {
			toast.error('Failed to fetch data');
		} finally {
			setLoading(false);
		}
	};

	const getPaymentPlans = (plan: IPlan) => {
		return [
			{
				planName: 'Monthly',
				price: plan.monthly_price,
				key: 'monthly_price',
				duration: 30,
			},
			{
				planName: 'Quarterly',
				price: plan.quarterly_price,
				key: 'quarterly_price',
				duration: 90,
			},
			{
				planName: 'Half Yearly',
				price: plan.half_yearly_price,
				key: 'half_yearly_price',
				duration: 180,
			},
			{
				planName: 'Yearly',
				price: plan.yearly_price,
				key: 'yearly_price',
				duration: 365,
			},
		];
	};

	React.useEffect(() => {
		fetchData();
	}, []);
	return (
		<div>
			<PageTitle title='Purchase Plan' />
			<p className='mt-1 text-sm text-gray-500'>
				Choose a plan and billing period that suits you best
			</p>

			{loading && <Spinner parentHeight='120px' />}

			<div className='mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4'>
				{plans.map((plan: any) => {
					const paymentPlans = getPaymentPlans(plan);
					const isSelected = selectedPaymentPlan?.mainPlan?.id === plan.id;

					return (
						<div
							key={plan.id}
							className={`flex flex-col justify-between gap-5 rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md ${
								isSelected
									? 'border-emerald-500 ring-2 ring-emerald-500/30'
									: 'border-gray-200'
							}`}
						>
							<div className='flex flex-col gap-4'>
								{plan.images?.[0] ? (
									<img
										src={plan.images[0]}
										alt={plan.name}
										className='h-36 w-full rounded-xl object-cover'
									/>
								) : (
									<div className='flex h-36 w-full items-center justify-center rounded-xl bg-linear-to-br from-emerald-100 to-gray-50'>
										<Dumbbell size={36} className='text-emerald-500/70' />
									</div>
								)}

								<div>
									<h2 className='text-lg font-bold text-gray-900'>{plan.name}</h2>
									<p className='mt-1 line-clamp-3 text-sm leading-relaxed text-gray-500'>
										{plan.description}
									</p>
								</div>

								<ul className='flex flex-col gap-2 border-t border-gray-100 pt-4'>
									{plan.features.map((feature: any, index: number) => (
										<li
											key={index}
											className='flex items-start gap-2 text-sm text-gray-700'
										>
											<Check
												size={16}
												className='mt-0.5 shrink-0 text-emerald-500'
											/>
											<span className='line-clamp-1'>{feature}</span>
										</li>
									))}
								</ul>
							</div>

							<div className='flex flex-col gap-4 border-t border-gray-100 pt-4'>
								<h3 className='text-xs font-semibold uppercase tracking-wider text-gray-400'>
									Billing period
								</h3>

								<div className='grid grid-cols-2 gap-2'>
									{paymentPlans.map((paymentPlan) => {
										const isActive =
											isSelected &&
											selectedPaymentPlan?.paymentPlan?.key === paymentPlan.key;
										return (
											<button
												type='button'
												key={paymentPlan.key}
												onClick={() =>
													setSelectedPaymentPlan({
														mainPlan: plan,
														paymentPlan,
													})
												}
												className={`flex flex-col items-start rounded-lg border px-3 py-2 text-left transition-colors ${
													isActive
														? 'border-emerald-500 bg-emerald-50'
														: 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
												}`}
											>
												<span className='text-xs text-gray-500'>
													{paymentPlan.planName}
												</span>
												<span
													className={`text-base font-bold ${
														isActive ? 'text-emerald-600' : 'text-gray-900'
													}`}
												>
													${paymentPlan.price}
												</span>
											</button>
										);
									})}
								</div>

								<Button
									size='lg'
									className='h-10 w-full bg-emerald-600 font-semibold text-white hover:bg-emerald-500'
									disabled={!isSelected || !selectedPaymentPlan?.paymentPlan}
									onClick={() =>
										router.push('/account/user/purchase-plan/checkout')
									}
								>
									Checkout
								</Button>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}

export default PurchasePlanPage;
