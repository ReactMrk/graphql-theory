import { AppWithApiRest, AppWithGraphql } from './component';
import "tailwindcss";

function App() {

  return (
    <div className='flex w-full pt-10'>
      <AppWithApiRest />
      <AppWithGraphql />
    </div>
  )
}

export default App
