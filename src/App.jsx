import { Dock, Home, Mobile, Navbar, Welcome } from "#components";
import { Contact, Finder, Image, Photos, Resume, Safari, Terminal, Text } from "#windows";
import gsap from "gsap";

import { Draggable } from "gsap/Draggable";
gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main>
      <div className="desktop-only">
        <Navbar />
        <Welcome />
        <Dock />
        <Home />

        <Image />
        <Resume />
        <Text />

        <Contact />
        <Finder />
        <Photos />
        <Safari />
        <Terminal />
      </div>
      <Mobile />
    </main>
  );
};

export default App;
