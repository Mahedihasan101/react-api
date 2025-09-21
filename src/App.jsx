
import { Suspense } from 'react';
import './App.css';
import Users from './users';
import Friends from './friends';


const fetchFriends = async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
}

function App() {

  const friendsPromise = fetchFriends();

  return (
    <>
     
      <h1>Vite + React</h1>
      
      
      <Suspense fallback={<h3>Friends are coming for treat...</h3>}>
        <Friends  friendsPromise ={ friendsPromise }></Friends>
      </Suspense>
    </>
  )
}

export default App
