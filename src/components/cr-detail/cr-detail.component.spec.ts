import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CrDetailComponent } from './cr-detail.component';
import { SessionService } from '../../session/session.service';
import { users } from '../../api/fixtures';
import { ReqUser } from '../../models/cr.models';
import { __await } from 'tslib';
import { CrApiService } from '../../api/cr-api.service';

const flush = () => new Promise((r) => setTimeout(r, 0));

async function render(user: ReqUser, id: string): Promise<ComponentFixture<CrDetailComponent>> {
	TestBed.configureTestingModule({
		imports: [CrDetailComponent],
		providers: [{ provide: SessionService, useValue: { user } }],
	});
	await TestBed.compileComponents();
	const fixture = TestBed.createComponent(CrDetailComponent);
	fixture.componentInstance.id = id;
	fixture.detectChanges(); // ngOnInit -> load()
	await flush(); // let the mock API resolve
	fixture.detectChanges(); // render the loaded state
	return fixture;
}

async function renderWithFailure(
    user: ReqUser,
    id: string):Promise<ComponentFixture<CrDetailComponent>> {
    const fixture = await render(user, id);
    const api = fixture.debugElement.injector.get(CrApiService);
    api.failNext = true;
    await fixture.componentInstance.load();
    fixture.detectChanges();
    return fixture;
}

describe('CrDetailComponent', () => {
	it('loads and renders the change request title', async () => {
		const fixture = await render(users.approver, 'CR-1');
		expect(fixture.nativeElement.querySelector('.cr-detail__header h2').textContent).toContain('Add 1 unit of SKU-A');
	});

	it('approves a pending change request', async() =>{
		const fixture =await render(users.approver,'CR-1');
		await fixture.componentInstance.approve();
		expect(fixture.componentInstance.detail?.status).toBe('APPROVED')
	})

	it('rejects a pending change request with a reason', async () => {
    const fixture = await render(users.approver, 'CR-1');
    const component = fixture.componentInstance;
	component.rejectControl.setValue('Incorrect quantity');
    await component.reject();
    expect(component.detail?.status).toBe('REJECTED');
    expect(component.detail?.audit.at(-1)?.note).toBe('Incorrect quantity');
	});

	it('does not reject when the reason is empty', async () => {
    const fixture = await render(users.approver, 'CR-1');
    const component = fixture.componentInstance;
    await component.reject();
    expect(component.detail?.status).toBe('PENDING_APPROVAL');
    expect(component.rejectControl.touched).toBe(true);
	});

	it('shows an error when approve API fails', async () => {
    const fixture = await render(users.approver, 'CR-1');
    const component = fixture.componentInstance;
    const api = fixture.debugElement.injector.get(CrApiService);
    api.failNext = true;
    await component.approve();
    expect(component.actionError).toBe('Network error');
	});

	it('shows an error when reject API fails', async () => {
    const fixture = await render(users.approver, 'CR-1');
    const component = fixture.componentInstance;
    const api = fixture.debugElement.injector.get(CrApiService);
    component.rejectControl.setValue('Incorrect quantity');
    api.failNext = true;
    await component.reject();
    expect(component.actionError).toBe('Network error');
	});

	it('hides actions for a read-only viewer on a pending CR', async () => {
		const fixture = await render(users.viewer, 'CR-1'); // viewer: cr_r_o only; CR-1 is PENDING_APPROVAL
		const action = fixture.nativeElement.querySelector('.cr-actions__approve');
		expect(action).toBeNull();
	});


	it('shows error and retries loading successfully', async () => {
		const fixture = await renderWithFailure(users.approver, 'CR-1');
		const component = fixture.componentInstance;
		expect(component.state.status).toBe('error');
		await component.load();
		expect(component.state.status).toBe('loaded');
	});


	it('shows loading state while fetching a change request', () => {
    const fixture = TestBed.createComponent(CrDetailComponent);
    fixture.detectChanges();
    expect(
        fixture.nativeElement.querySelector('.cr-detail__loading')
    ).not.toBeNull();
	});
	

});
