// src/app/(marketing)/page.tsx
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 py-16">
        <Card className="mx-auto max-w-2xl p-8">
          <h1 className="text-4xl font-bold text-center mb-4">
            DSN-Fix
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Setup réussi avec src/ ! Prêt à construire 🚀
          </p>
          <Button className="w-full" size="lg">
            Commencer l'analyse
          </Button>
        </Card>
      </div>
    </div>
  );
}