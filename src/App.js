import logo from './logo.svg';
import './App.css';
import { Mylist} from './components/Mylist/Mylist';
import { MyMenu } from './components/Praktika/Praktika';
// import {UserTable} from './components/Cities/Cities';
import {Table} from './components/Gallary/Gallary'

const Navigation =[
  {id: 1, label: "Главная"},
  {id: 2, label: "Каталог",},
  {id: 3, label: "Контакты",}
]

const Gallary =[
  {id: 1, url:"", title:"Фото 1",author: "Ирина"},
  {id: 1, url:"https://rtraveler.ru/travel/hochu-zagruzit-foto-na-sajt-russian-traveler-chto-mne-nuzhno-znat/", title:"Фото 1",author: "Олег"},
  {id: 1, url:"https://rtraveler.ru/travel/hochu-zagruzit-foto-na-sajt-russian-traveler-chto-mne-nuzhno-znat/", title:"Фото 1",author: "Юра"}


]


function App() {
  return (
    <div className="App">
     <MyMenu items = {Navigation} activeId = {2}></MyMenu>
    {/* <UserTable users={users} formatAge={formatAge} /> */}
    <Table items = {Gallary}/>
    </div>
  );
}

export default App;
