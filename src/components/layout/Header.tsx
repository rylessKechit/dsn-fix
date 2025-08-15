export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div className="font-bold text-xl">DSN-Fix</div>
          <div className="space-x-4">
            <a href="/tarifs">Tarifs</a>
            <a href="/comment-ca-marche">Comment ça marche</a>
          </div>
        </nav>
      </div>
    </header>
  );
}