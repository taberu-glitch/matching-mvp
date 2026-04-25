import Header from "@/components/Header";
import CategoryBar from "@/components/CategoryBar";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <CategoryBar />
      <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>
      <footer className="border-t border-ink-100 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8 text-xs text-ink-500">
          © {new Date().getFullYear()} MatchingMVP
        </div>
      </footer>
    </>
  );
}
