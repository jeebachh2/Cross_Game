import Icon from "../Icon/Icon";
import './Card.css';
function Card({ onPlay, Player, index, GameEnd  }) {
    let icon = <Icon />
    if(Player == 'x' ) {
        icon == <Icon name={"cross"} />
    } else if(Player == '0') {
        icon = <Icon name={"circle"} />
    }
  
    
    return (
        <div className="card" onClick={() =>!GameEnd && Player=="" && onPlay(index)} >

            {icon}

        </div>
    )
}

export default Card;