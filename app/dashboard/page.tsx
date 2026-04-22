import { Card } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="flex-1 p-6">
      <Card className="p-6">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your link management dashboard.
        </p>
      </Card>
    </div>
  );
}
