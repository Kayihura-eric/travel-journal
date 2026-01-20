import './main.css';
export default function Main(props){
    return(
        <main>
            <div className="content">
               <div className="img-content">
                   <img src={props.img.src} alt={props.img.alt} />
                </div> 
                <div className="content-text">
                    <h4 className="country">{props.country} <span><a href="https://netopslabs.isoc.org/erickayihura900@gmail.com/">{props.link}</a></span></h4>
                    <h1 className="name">{props.name}</h1>
                    <p className="date">{props.date}</p>
                    <p className="text">{props.text}</p>
                </div>
            </div>
        </main>
    )
}