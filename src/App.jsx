import { Route, Routes } from 'react-router'
import { ListA } from './components/ListA'
import { ListB } from './components/ListB'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<ListA />} />
      <Route path="/list-b" element={<ListB />} />
    </Routes>
  )
}

export { App }
