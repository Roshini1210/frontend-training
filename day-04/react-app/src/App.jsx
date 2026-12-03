import Footer from "./Footer";
import Header from "./Header";
import MainContent from "./MainContent";
import Welcome from "./Welcome";
import StudentCard from "./StudentCard";
import ProductCard from "./ProductCard";


function App() {
  return (
    <div>
      <Header />
      <Welcome></Welcome>
      <StudentCard name = "Rose" dept = "CSE" year = {2} clg = "SVCE"/>
      <StudentCard name = "Jivi" dept = "ECE" year = {2} clg = "SVCE"/>
      <StudentCard name = "Prince" dept = "AD" year = {4} clg = "IIT"/>
      <StudentCard name = "Ajay" dept = "MECH" year = {3} clg = "AVS"/>
      <ProductCard name = "Soap" price = {50} cat = "grocery" />
      <ProductCard name = "Mobile" price = {25000} cat = "accessories" />
      <ProductCard name = "Food" price = {500} cat = "Edibles" />
      <MainContent></MainContent>
      <Footer></Footer>
    </div>
  )
}

export default App;