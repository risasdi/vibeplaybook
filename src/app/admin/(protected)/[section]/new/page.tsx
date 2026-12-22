import { requireAdminPage } from '@/lib/supabase/admin-guard';
import { getSection } from '@/lib/queries/admin';
import { emptyItem } from '@/lib/validators/defaults';
import { ItemEditor } from '@/components/admin/ItemEditor';

export default async function NewItem({ params }: { params: Promise<{ section: string }> }) {
  await requireAdminPage();
  const section = getSection((await params).section);
  return <ItemEditor key={section} section={section} item={emptyItem(section)} id={null} preview={null} />;
}
