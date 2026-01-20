import './header.css';
export default function Header(props){
    return(
        <header>
            <div className="logo">
                <img src={props.img} alt="logo" />
            </div>
            <div className="title">
                <h2>{props.title}</h2>
            </div>
        </header>
    )
}