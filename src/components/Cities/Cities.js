import './Cities.css';

function UserRow(props)
{
    const style = { color: props.isYoung ? 'red' : 'black', fontWeight: props.isYoung ? 'bold' : 'normal' };
      return (
    <tr>
      <td>{props.name}</td>
      <td style={style}>{props.age}</td>
      <td>{props.city}</td>
    </tr>
  );
};


function UserTable(props) {
if (!props.users || props.users.length === 0) {
    return <p>Пользователи отсутствуют</p>;
  }

 return (
    <table border="1">
      <thead>
        <tr>
          <th>Имя</th>
          <th>Возраст</th>
          <th>Город</th>
        </tr>
      </thead>
      <tbody>
        {props.users.map((user) => (
          <UserRow 
            key={user.id}
            name={user.name}
            city={user.city}
            age={props.formatAge(user.age)}
            young={user.age < 25}
          />
        ))}
      </tbody>
    </table>
  );
};






export default Cities;
