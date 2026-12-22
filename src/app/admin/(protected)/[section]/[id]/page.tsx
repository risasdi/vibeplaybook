import { loadItem } from '@/lib/queries/admin';
import { ItemEditor } from '@/components/admin/ItemEditor';

export default async function EditItem({ params }: { params: Promise<{ section: string; id: string }> }) {
  const { section, id } = await params;
  const props = await loadItem(section, id);
  return <ItemEditor key={id} {...props} />;
}
