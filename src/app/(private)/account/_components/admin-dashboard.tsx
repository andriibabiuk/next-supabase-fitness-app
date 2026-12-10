import React, { useEffect } from 'react';
import DashboardCard from './dashboard-card';
import { getSubscriptionsReport, getUsersReport } from '@/actions/dashboard';
import toast from 'react-hot-toast';
import {
	DollarSign,
	Receipt,
	ShieldCheck,
	UserCheck,
	Users,
} from 'lucide-react';

function AdminDashboard() {
	const [userData, setUserData] = React.useState<any>({
		users_count: 0,
		customers_count: 0,
		admins_count: 0,
	});

	const [subscriptionData, setSubscriptionData] = React.useState<any>({
		subscriptions_count: 0,
		revenue: 0,
	});

	const fetchData = async () => {
		try {
			const usersReportResponse: any = await getUsersReport();
			if (usersReportResponse.success) {
				setUserData(usersReportResponse.data);
			} else {
				toast.error(usersReportResponse.message);
			}

			const subscriptionsReportResponse: any = await getSubscriptionsReport();
			if (subscriptionsReportResponse.success) {
				setSubscriptionData(subscriptionsReportResponse.data);
			} else {
				toast.error(subscriptionsReportResponse.message);
			}
		} catch (error) {
			toast.error('An error occured while fetching data');
		}
	};

	useEffect(() => {
		fetchData();
	}, []);

	return (
		<div className='flex flex-col gap-8'>
			<div>
				<h2 className='text-xs font-semibold uppercase tracking-wide text-gray-500'>
					Users / Customers
				</h2>
				<div className='mt-3 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4'>
					<DashboardCard
						value={userData?.users_count || 0}
						name='Total Users'
						description='Total number of users'
						icon={Users}
						color='sky'
					/>

					<DashboardCard
						value={userData?.customers_count || 0}
						name='Total Customers'
						description='Total number of customers'
						icon={UserCheck}
						color='emerald'
					/>

					<DashboardCard
						value={userData?.admins_count || 0}
						name='Total Admins'
						description='Total number of admins'
						icon={ShieldCheck}
						color='violet'
					/>
				</div>
			</div>

			<div>
				<h2 className='text-xs font-semibold uppercase tracking-wide text-gray-500'>
					Subscriptions
				</h2>
				<div className='mt-3 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4'>
					<DashboardCard
						value={subscriptionData?.subscriptions_count || 0}
						name='Total Subscriptions'
						description='Total number of subscriptions'
						icon={Receipt}
						color='amber'
					/>

					<DashboardCard
						value={subscriptionData?.revenue || 0}
						name='Revenue'
						description='Total revenue generated'
						icon={DollarSign}
						color='emerald'
						isCurrency
					/>
				</div>
			</div>
		</div>
	);
}

export default AdminDashboard;
