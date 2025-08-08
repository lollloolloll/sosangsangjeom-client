export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full flex flex-col h-safe-screen bg-gray-100">
      {children}
    </div>
  );
}
