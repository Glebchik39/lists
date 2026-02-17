import './Praktika.css';

function Navigation(props) {
  const isActive = props.item.id === props.activeId;
  const style = { fontWeight: isActive ? "bold" : "normal" };
  return (
    <li style={style}>
      {props.item.id} - {props.item.label}
    </li>
  );
}

export function MyMenu(props) {
  return (
    <ul>
      {props.items.map(navigation => (<Navigation key={navigation.id} item={navigation} activeId={props.activeId}/>
      ))}
    </ul>


  );
}



export default MyMenu;