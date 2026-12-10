import PageTitle from '@/components/ui/page-title';
import PlanForm from '../../_components/plan-form';

function EditPlanPage() {
	let initialValues = {};
	return (
		<div>
			<PageTitle title='Edit Plan' />
			<PlanForm formType='edit' initialValues={initialValues} />
		</div>
	);
}

export default EditPlanPage;
