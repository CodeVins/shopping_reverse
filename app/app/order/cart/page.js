import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CartView } from '@/components/Account';

export default function Page() {
  return (
    <>
      <Header mobile="plain" />
      <main className="page-acct">
        <CartView />
      </main>
      <Footer mobileHidden />
    </>
  );
}
