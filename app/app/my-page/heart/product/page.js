import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { HeartView } from '@/components/Account';

export default function Page() {
  return (
    <>
      <Header mobile="plain" />
      <main className="page-acct">
        <HeartView />
      </main>
      <Footer mobileHidden />
    </>
  );
}
