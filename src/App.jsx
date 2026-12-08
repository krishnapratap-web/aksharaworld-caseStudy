
import Hero from './sections/Hero'
import Overview from "./sections/Overview";
import ProjectShowcase from "./sections/projectShowcase";
import Vision from './sections/Vision'
import Approach from './sections/Approach';
import TechnologyStack from './sections/TechnologyStack';
import ProjectImpact from './sections/ProjectImpact';

const App = () => {
  return (
    <div>
      <main>
        <Hero/>
        <ProjectShowcase/>
        <Overview/>
        <Vision/>
        <Approach/>
        <TechnologyStack/>
        <ProjectImpact/>
      </main>
    </div>
  )
}

export default App