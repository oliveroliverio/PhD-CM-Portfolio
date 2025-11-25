export function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8">
      <div className="container mx-auto px-8 text-center">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} Oliverse-Alpha. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
