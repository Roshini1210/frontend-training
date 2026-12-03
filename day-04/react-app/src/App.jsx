import Footer from "./Footer";
import Header from "./Header";
import MainContent from "./MainContent";
import Welcome from "./Welcome";
import StudentCard from "./StudentCard";

function App(){
  return (
    <div>
      <Header/>
  <Welcome></Welcome>
  <StudentCard/>
   <StudentCard/>
    <StudentCard/>
  <MainContent></MainContent>
  <Footer></Footer>
    </div>
  )
}

export default App;