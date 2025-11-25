import Header from '../../components/Header';
import Banner from '../../components/Banner';
import { Footer } from '../../components/Footer';
import AboutSection from '../../components/About';
import Playlist from '../../components/Playlist';

function home() {
  return (
    <>
      <Header />
      <Banner />
      <AboutSection />
      <Playlist />
      <Footer />
    </>
  );
}

export default home;
