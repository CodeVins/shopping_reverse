import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MyPageView } from '@/components/Account';

export default function Page() {
  return (
    <>
      <Header mobile="plain" />
      <main className="page-acct">
        <MyPageView />
      </main>
      <Footer mobileHidden />
    </>
  );
}
