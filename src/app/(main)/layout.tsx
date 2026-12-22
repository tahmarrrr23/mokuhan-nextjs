import { Header } from "@/components/layout/header/header";

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header environment={process.env.NODE_ENV} />
      <main>{children}</main>
    </>
  );
}
