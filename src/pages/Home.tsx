import { Navbar } from '../components/Navbar';
import { Cover } from './Cover';
import { SelectedWork } from '../components/SelectedWork';
import { AboutSection } from './About';
import { Recognition } from './Recognition';
import { Contact } from './Contact';

export const Home = () => {
  return (
    <div className="bg-jet-black min-h-screen">
      <Navbar />
      <Cover />
      <SelectedWork />
      <AboutSection />
      <Recognition />
      <Contact />
    </div>
  );
};
