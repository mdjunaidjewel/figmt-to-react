
import Navbar from './../Navbar/Navbar';
import Hero from './../Hero/Hero';
import Approach from './../Approach/Approach';
import ExperienceStats from '../../pages/ExperienceStats/ExperienceStats';
import Marquee from '../Marquee/Marquee';
import Portfolio from '../../pages/Portfolio/Portfolio';
import PortfolioBanner from '../../pages/Portfolio/PortfolioBanner';
import PortfolioGrid from '../../pages/Portfolio/PortfolioGrid';
import ExpertiseSection from '../../pages/ExpertiseSection/ExpertiseSection';
import StatsSection from '../../pages/StatsSection/StatsSection';
import LogoGrid from '../../pages/LogoGrid/LogoGrid';
import VideoReelSection from '../../pages/StatsSection/VideoReelSection';
import TestimonialSection from '../../pages/TestimonialSection/TestimonialSection';
import ContactSection from '../../pages/ContactSection/ContactSection';
import AwardsSection from '../../pages/AwardsSection/AwardsSection';
import FunFacts from '../../pages/FunFacts/FunFacts';
import BlogGrid from '../../pages/BlogGrid/BlogGrid';
import Footer from '../Footer/Footer';

const Root = () => {
    return (
      <div>
        <Navbar />
        <Hero />
        <Approach />
        <ExperienceStats />
        <Marquee />
        <Portfolio />
        <PortfolioBanner />
        <PortfolioGrid />
        <ExpertiseSection />
        <StatsSection />
        <LogoGrid />
        <VideoReelSection />
        <TestimonialSection />
        <ContactSection />
        <AwardsSection />
        <FunFacts />
        <BlogGrid />
        <Footer />
      </div>
    );
};

export default Root;