'use client';
import { getAllCustomers } from '@/actions/users';
import PageTitle from '@/components/ui/page-title';
import Spinner from '@/components/ui/spinner';
import {
	TableHeader,
	TableRow,
	TableHead,
	TableBody,
	TableCell,
	Table,
} from '@/components/ui/table';
import { IUser } from '@/interfaces';
import { UserCheck } from 'lucide-react';
import React from 'react';
import toast from 'react-hot-toast';

function AdminCustomersList() {
	const [loading, setLoading] = React.useState<boolean>(true);
	const [customers, setCustomers] = React.useState<IUser[]>([]);

	const fetchData = async () => {
		try {
			setLoading(true);
			const response: any = await getAllCustomers();
			if (!response.success) {
				throw new Error(response.message);
			}
			setCustomers(response.data);
		} catch (error) {
			toast.error('Failed to fetch customers');
		} finally {
			setLoading(false);
		}
	};

	React.useEffect(() => {
		fetchData();
	}, []);

	const columns = ['Customer ID', 'Name', 'Email'];

	return (
		<div>
			<div className='flex flex-wrap items-end justify-between gap-4'>
				<PageTitle title='Customers' />
				{!loading && customers.length > 0 && (
					<div className='rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-2 shadow-sm'>
						<p className='text-xs text-emerald-700'>Total customers</p>
						<p className='text-lg font-bold text-emerald-700'>
							{customers.length}
						</p>
					</div>
				)}
			</div>

			{loading && <Spinner parentHeight='150px' />}

			{!customers.length && !loading && (
				<div className='mt-7 flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center'>
					<UserCheck size={32} className='text-gray-300' />
					<p className='text-sm text-gray-500'>
						There are no customers at the moment.
					</p>
				</div>
			)}

			{customers.length > 0 && !loading && (
				<div className='mt-7 max-w-3xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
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
							{customers.map((item: IUser) => (
								<TableRow key={item.id}>
									<TableCell className='px-4 py-3 text-gray-500'>
										#{item.id}
									</TableCell>
									<TableCell className='px-4'>
										<div className='flex items-center gap-3'>
											<div className='flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700'>
												{item.name?.charAt(0).toUpperCase()}
											</div>
											<span className='font-medium text-gray-900'>
												{item.name}
											</span>
										</div>
									</TableCell>
									<TableCell className='px-4 text-gray-600'>
										{item.email}
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
			)}
		</div>
	);
}

export default AdminCustomersList;
