import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const contentItems = [
  { id: 'CT-201', title: 'Profile image review', priority: 'High', status: 'Pending' },
  { id: 'CT-202', title: 'Video clip flagged', priority: 'Medium', status: 'Escalated' },
];

export default function SuperAdminContentPage() {
  return (
    <SuperAdminShell title="Content Review" description="Review media assets, profile content, and account evidence submissions." activeHref="/super-admin/content">
      <div className="glass p-6">
        <div className="grid gap-3">
          {contentItems.map((item) => (
            <div key={item.id} className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="text-sm text-slate-500">{item.id}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`badge ${item.status === 'Escalated' ? 'badge-red' : 'badge-orange'}`}>{item.status}</span>
                  <span className="badge badge-blue">{item.priority}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SuperAdminShell>
  );
}
