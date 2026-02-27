import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import TopList from "./Components/TopList/TopList";
import Bgimage from "./assets/2.png";
import Banner from "./Components/Banner/Banner";
import OutServices from "./Components/OutServices/OutServices";
import Footer from "./Components/Footer/Footer";

const BgStyle = {
  backgroundImage: `url(${Bgimage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: " no-repeat",
};
const App = () => {
  return (
    <div style={BgStyle} className="overflow-hidden">
      <div className="min-h-screen bg-white/50 backdrop-blur-3xl">
        <Navbar />
        <Hero />
        <TopList />
        <Banner/>
        <OutServices/>
        <Footer/>
      </div>
    </div>
  );
};

export default App;
