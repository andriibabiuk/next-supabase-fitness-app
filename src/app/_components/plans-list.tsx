import { getAllPlans } from '@/actions/plans';
import { IPlan } from '@/interfaces';
import { Check, Dumbbell } from 'lucide-react';
import React, { useEffect } from 'react';
import toast from 'react-hot-toast';

function PlansList() {
	const [plans = [], setPlans] = React.useState<IPlan[]>([]);

	const fetchPlans = async () => {
		try {
			const response: any = await getAllPlans();
			if (response.success) {
				// sort plans by monthy price
				const sortedPlans = response.data.sort(
					(a: IPlan, b: IPlan) => a.monthly_price - b.monthly_price,
				);
				setPlans(sortedPlans);
			} else {
				setPlans([]);
			}
		} catch (error) {
			toast.error('Failed to fetch plans');
		}
	};

	useEffect(() => {
		fetchPlans();
	}, []);

	return (
		<div className='mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
			{plans.map((plan) => (
				<div
					key={plan.id}
					className='group flex cursor-pointer flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-white/3 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-[0_8px_40px_-12px_rgb(16_185_129/0.45)]'
				>
					<div className='flex flex-col gap-4'>
						{plan.images?.[0] ? (
							<img
								src={plan.images[0]}
								alt={plan.name}
								className='h-44 w-full rounded-xl object-cover'
							/>
						) : (
							<div className='flex h-44 w-full items-center justify-center rounded-xl bg-linear-to-br from-emerald-500/20 to-white/5'>
								<Dumbbell size={40} className='text-emerald-400/70' />
							</div>
						)}

						<div>
							<h3 className='text-xl font-bold text-white'>{plan.name}</h3>
							<p className='mt-1.5 line-clamp-3 text-sm leading-relaxed text-gray-400'>
								{plan.description}
							</p>
						</div>

						<ul className='flex flex-col gap-2.5 border-t border-white/10 pt-4'>
							{plan.features.map((feature, index) => (
								<li
									key={index}
									className='flex items-start gap-2 text-sm text-gray-300'
								>
									<Check size={16} className='mt-0.5 shrink-0 text-emerald-400' />
									<span className='line-clamp-1'>{feature}</span>
								</li>
							))}
						</ul>
					</div>

					<div className='border-t border-white/10 pt-4'>
						<span className='text-xs uppercase tracking-wider text-gray-500'>
							Starts at
						</span>
						<div className='flex items-baseline gap-1'>
							<span className='text-3xl font-extrabold text-emerald-400'>
								${plan.monthly_price}
							</span>
							<span className='text-sm text-gray-400'>/ month</span>
						</div>
					</div>
				</div>
			))}
		</div>
	);
}

export default PlansList;
