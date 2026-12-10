import { Button } from '@/components/ui/button';
import PageTitle from '@/components/ui/page-title';
import Link from 'next/link';

function AdminPlansPage() {
	return (
		<div>
			<div className='flex justify-between items-center'>
				<PageTitle title='Plans' />
				<Button nativeButton={false} render={<Link href='/account/admin/plans/add' />}>
					Add Plan
				</Button>
			</div>
		</div>
	);
}

export default AdminPlansPage;
