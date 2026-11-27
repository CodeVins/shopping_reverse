import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TabBar from '@/components/TabBar';
import HomeView from './HomeView';

export default function Page() {
  return (
    <>
      <Header mobile="home" />
      <HomeView />
      <Footer />
      <TabBar />
    </>
  );
}
