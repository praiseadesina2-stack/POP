import Nav from '../components/Nav';
import Hero from '../components/Chapter1_Awakening/Hero';
import DNA from '../components/Chapter2_DNA/DNA';
import Frontlines from '../components/Chapter3_Frontlines/Frontlines';
import Media from '../components/Chapter4_Media/Media';
import Visionaries from '../components/Chapter5_Visionaries/Visionaries';
import ComingSoon from '../components/Chapter_ComingSoon/ComingSoon';
import Devotionals from '../components/Chapter6_Devotionals/Devotionals';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <DNA />
        <Frontlines />
        <Media />
        <Visionaries />
        <ComingSoon />
        <Devotionals />
      </main>
      <Footer />
    </>
  );
}
