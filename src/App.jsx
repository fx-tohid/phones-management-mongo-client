import { Suspense } from 'react'
import './App.css'
import Phones from './components/Phones'

function App() {
  const phonesPromise = fetch('http://localhost:1010/users').then(res => res.json())
  return (
    <>
      <h1>Simple database connection practice with mongo DB</h1>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Phones phonesPromise={phonesPromise} />
      </Suspense>
    </>
  )
}

export default App
