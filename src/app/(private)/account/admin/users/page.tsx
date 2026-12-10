'use client';
import { getAllUsers } from '@/actions/users';
import PageTitle from '@/components/ui/page-title';
import React from 'react';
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
import { IUser } from '@/interfaces';
import { Users } from 'lucide-react';

function AdminUsersListPage() {
	const [users, setUsers] = React.useState<IUser[]>([]);
	const [loading, setLoading] = React.useState(true);

	const fetchData = async () => {
		try {
			setLoading(true);
			const response: any = await getAllUsers();
			if (!response.success) {
				throw new Error(response.message);
			}
			setUsers(response.data);
		} catch (error) {
			toast.error('Failed to fetch users');
		} finally {
			setLoading(false);
		}
	};

	React.useEffect(() => {
		fetchData();
	}, []);

	const columns = [
		'User ID',
		'Name',
		'Email',
		'Is Admin',
		'Is Active',
		'Created At',
	];

	const renderBadge = (value: boolean, activeClass: string) => (
		<span
			className={`rounded-full px-2.5 py-1 text-xs font-medium ${
				value ? activeClass : 'bg-gray-100 text-gray-500'
			}`}
		>
			{value ? 'Yes' : 'No'}
		</span>
	);

	return (
		<div>
			<div className='flex flex-wrap items-end justify-between gap-4'>
				<PageTitle title='Users' />
				{!loading && users.length > 0 && (
					<div className='rounded-xl border border-gray-200 bg-white px-4 py-2 shadow-sm'>
						<p className='text-xs text-gray-500'>Total users</p>
						<p className='text-lg font-bold text-gray-900'>{users.length}</p>
					</div>
				)}
			</div>

			{loading && <Spinner parentHeight='150px' />}

			{!users.length && !loading && (
				<div className='mt-7 flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center'>
					<Users size={32} className='text-gray-300' />
					<p className='text-sm text-gray-500'>
						There are no users at the moment.
					</p>
				</div>
			)}

			{users.length > 0 && !loading && (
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
							{users.map((item: IUser) => (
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
									<TableCell className='px-4'>
										{renderBadge(item.is_admin, 'bg-violet-50 text-violet-700')}
									</TableCell>
									<TableCell className='px-4'>
										{renderBadge(
											item.is_active,
											'bg-emerald-50 text-emerald-700',
										)}
									</TableCell>
									<TableCell className='px-4 text-gray-600'>
										{dayjs(item.created_at).format('MMM DD, YYYY hh:mm A')}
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

export default AdminUsersListPage;
