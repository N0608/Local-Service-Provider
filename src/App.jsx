import About from './CompanyServices'
import Navbar from './Home/Navigate'
import Sustainable from './Sustainable'
import OurCompany from './CompanyServices'
import Services from './Home/Services'
import WhyChooseUs from './Home/whychoose'
import QuickSteps from './Home/EasyQuick'
import PlumbingSection from './Home/trustvideo'
import RecentContainer from './Home/RecentContainer'
import Testimonials from './Home/Review'
import BlogSection from './Home/BlogHome'
import FAQ from './Home/Frequently'
import Help from './Home/Help'
import Footer from './Home/Footer'
function App() {
  return (
    <div
      style={{
        backgroundColor: "#faf9f9",
      }}>
      <>

        <Navbar />
        <Sustainable />
        <OurCompany />
        <Services />
        <WhyChooseUs />
        <QuickSteps />
        <PlumbingSection />
        <RecentContainer />
        <Testimonials />
        <BlogSection />
        <FAQ />
        <Help />
      <Footer />
      </>
    </div>
  )
}

export default App
