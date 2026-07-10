import type { ReactNode } from 'react';
import { AdminShell } from './AdminShell';

interface DashboardShellProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function DashboardShell({ title, description, children }: DashboardShellProps) {
  return (
    <AdminShell title={title} description={description}>
      {children}
    </AdminShell>
  );
}
