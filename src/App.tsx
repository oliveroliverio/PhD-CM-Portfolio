import { HeaderNav } from '@/components/HeaderNav';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';
import { HeroSection } from '@/components/HeroSection';
import { DisciplineSection } from '@/components/DisciplineSection';
import { AboutSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { MusicIcon, HeadphonesIcon, MicIcon, RadioIcon, CodeIcon, BrainIcon, DatabaseIcon, CpuIcon, MicroscopeIcon, FlaskConicalIcon, DnaIcon, PillIcon } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgressBar />
      <HeaderNav />

      <main>
        <HeroSection />

        <DisciplineSection
          id="music-tech"
          title="Music Technology"
          subtitle="I craft immersive soundscapes and develop music production tools trying to push boundaries of audio innovation."
          bulletPoints={[
            {
              icon: MusicIcon,
              text: 'Audio production and sound design using industry-standard DAWs and synthesis tools',
            },
            {
              icon: HeadphonesIcon,
              text: 'Mixing and mastering techniques for professional-grade audio output',
            },
            {
              icon: MicIcon,
              text: 'Live performance systems and real-time audio processing',
            },
            {
              icon: RadioIcon,
              text: 'MusicIcon technology research and development of innovative audio plugins',
            },
          ]}
          ctaText="View Musician Profile"
          ctaLink="https://musician-profile.com"
          backgroundImage="https://c.animaapp.com/mi7mhk5tOYge47/img/ai_2.png"
          accentClass="text-gradient-2"
        />

        <DisciplineSection
          id="development-ai"
          title="Development & AI"
          subtitle="Building intelligent systems that learn, adapt, and solve complex problems through advanced machine learning and software engineering."
          bulletPoints={[
            {
              icon: CodeIcon,
              text: 'Full-stack development with modern frameworks and cloud-native architectures',
            },
            {
              icon: BrainIcon,
              text: 'Machine learning model development and deployment at scale',
            },
            {
              icon: DatabaseIcon,
              text: 'Data engineering pipelines and distributed systems design',
            },
            {
              icon: CpuIcon,
              text: 'AI research and implementation of neural network architectures',
            },
          ]}
          ctaText="View Developer & AI Profile"
          ctaLink="https://developer-profile.com"
          backgroundImage="https://c.animaapp.com/mi7mhk5tOYge47/img/ai_3.png"
          accentClass="text-gradient-1"
        />

        <DisciplineSection
          id="drug-discovery"
          title="Drug Discovery Science"
          enableAnimatedText={true}
          subtitle="I was originally trained as a drug discovery scientist, majoring in Biochemistry and Molecular Biology and working in the pharmaceutical and biotech industry for over 10 years.  However, I'm Advancing pharmaceutical research through computational methods and innovative approaches to molecular design and analysis."
          bulletPoints={[
            {
              icon: MicroscopeIcon,
              text: 'Computational chemistry and molecular modeling for drug candidate identification',
            },
            {
              icon: FlaskConicalIcon,
              text: 'High-throughput screening and assay development methodologies',
            },
            {
              icon: DnaIcon,
              text: 'Bioinformatics analysis and genomic data interpretation',
            },
            {
              icon: PillIcon,
              text: 'Structure-activity relationship studies and lead optimization',
            },
          ]}
          ctaText="View Scientist Profile"
          ctaLink="https://scientist-profile.com"
          backgroundImage="https://c.animaapp.com/mi7mhk5tOYge47/img/ai_4.png"
          accentClass="text-gradient-1"
        />

        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
