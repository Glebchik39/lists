import './Gallary.css';
function Gallary(props)
{
  if(props.item.url = "")
  {
    <p>Пусто</p>
  }
    return (
    <li>
      {props.item.id} - {props.item.url} - {props.item.title} - {props.item.author}
    </li>
  );
}

export function Table(props) {
  return (
    <ul>
      {props.items.map((element) => (<Gallary key={element.id} item={element}/>
      ))}
    </ul>
  );
}

export default Table;
