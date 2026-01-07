import { StorefrontHeader, StorefrontFooter } from "@/components/storefront";
import { auth } from "@/lib/auth";

export default async function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="flex min-h-screen flex-col">
      <StorefrontHeader
        cartItemCount={0} // Would come from cart context/API
        user={session?.user ? { name: session.user.name, email: session.user.email } : null}
      />
      <main className="flex-1">{children}</main>
      <StorefrontFooter />
    </div>
  );
}
