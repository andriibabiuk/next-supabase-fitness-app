import { LucideIcon } from 'lucide-react';
import React from 'react';

interface DashboardCardProps {
	name: string;
	description: string;
	value: number;
	isCurrency?: boolean;
	icon: LucideIcon;
	color?: 'emerald' | 'sky' | 'violet' | 'amber';
}

const colors = {
	emerald: 'bg-emerald-50 text-emerald-600',
	sky: 'bg-sky-50 text-sky-600',
	violet: 'bg-violet-50 text-violet-600',
	amber: 'bg-amber-50 text-amber-600',
};

function DashboardCard({
	name,
	description,
	value,
	isCurrency = false,
	icon: Icon,
	color = 'emerald',
}: DashboardCardProps) {
	return (
		<div className='flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md'>
			<div className='flex items-start justify-between gap-3'>
				<div>
					<h2 className='text-sm font-semibold text-gray-900'>{name}</h2>
					<p className='mt-0.5 text-xs text-gray-500'>{description}</p>
				</div>
				<div
					className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colors[color]}`}
				>
					<Icon size={20} />
				</div>
			</div>
			<p className='text-4xl font-extrabold tracking-tight text-gray-900'>
				{isCurrency ? `$${value}` : value}
			</p>
		</div>
	);
}

export default DashboardCard;
