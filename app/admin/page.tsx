import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { AdminDashboard } from './_components/admin-dashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect('/admin/login?callbackUrl=/admin');
  }
  return (
    <AdminDashboard
      user={{
        name: session.user.name ?? null,
        email: session.user.email ?? '',
      }}
    />
  );
}
