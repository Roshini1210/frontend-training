import Footer from "./Footer";
import Header from "./Header";
import MainContent from "./MainContent";
import Welcome from "./Welcome";
import StudentCard from "./StudentCard";
import ProductCard from "./ProductCard";
import ProfileCard from "./ProfileCard";


function App() {
  return (
    <div>
      <Header />
      <Welcome></Welcome>
      <ProfileCard name =" Rose" role = "Developer" skills = {["React","DSA","Git","Programming"]}/>
      <ProfileCard name =" Rose" role = "Data Analyst" skills = {["Power BI","DSA","pandas"]}/>
      <ProfileCard name =" Rose" role = "AI Engineer" skills = {["ML","DSA","DL","Programming"]}/>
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