import { CardImg } from "./Card.styles";

function Card(props) {
    return(
        <CardImg src={props.src}/>
    )
}

export default Card;