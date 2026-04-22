import { auth } from '@clerk/nextjs/server';
import { Card } from '@/components/ui/card';
import { getUserLinks } from '@/data/links';
import type { Link } from '@/db/schema';
import { CreateLinkDialog } from './components/create-link-dialog';
import { LinkListItem } from './components/link-list-item';

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  const links = await getUserLinks(userId);

  return (
    <div className="flex-1 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Links</h1>
            <p className="text-muted-foreground">
              {links.length === 0
                ? 'No shortened links yet. Create one to get started!'
                : `You have ${links.length} shortened ${links.length === 1 ? 'link' : 'links'}`}
            </p>
          </div>
          <CreateLinkDialog />
        </div>

        {links.length > 0 ? (
          <div className="space-y-3">
            {links.map((link: Link) => (
              <LinkListItem key={link.id} link={link} />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">
              Create your first shortened link to get started!
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
