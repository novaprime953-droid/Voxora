import { ManagerShell } from '../../components/manager/ManagerShell';

export default function ManagerSupportPage() {
  return (
    <ManagerShell title="Support Center" description="Handle tickets, refund requests, and bug reports with a premium operations workflow." activeHref="/manager/support">
      <div className="glass p-6">
        <div className="space-y-3">
          {['Refund request pending review', 'Technical issue escalated', 'Bug report assigned to engineering'].map((item) => (
            <div key={item} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/3 px-4 py-3 text-sm text-slate-200">
              <span>{item}</span>
              <span className="badge badge-blue">Open</span>
            </div>
          ))}
        </div>
      </div>
    </ManagerShell>
  );
}
