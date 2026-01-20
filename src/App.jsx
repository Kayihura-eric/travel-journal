import Header from "./components/Header"
import Main from "./components/Main";
import MainData from "./components/MainData";
import './App.css';
export default function App(){
  const MainContents = MainData.map(data=>{
    return <Main 
           key={data.id}
           {...data}//this is simple way to use object as props instead of listing each object property below
          //  img={data.img}
          //  country={data.country}
          //  link={data.link}
          //  name={data.name}
          //  date={data.date}
          //  text={data.text}
    />
  })
  return(
    <>
       <Header 
          img="images/logo.png" 
          title="my travel journal"
        />
        <div className="container">
        {MainContents}
        </div>
    </>   
  )
}