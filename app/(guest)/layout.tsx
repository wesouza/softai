
export default function GuestLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
        <div className="bg-neutral-100 flex min-h-svh w-full items-center justify-center p-6 md:p-10">
        {children}

        </div>
    );
  }