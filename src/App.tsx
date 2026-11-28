import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { PlaceholderScreen } from './screens/PlaceholderScreen'
import { HomeScreen } from './screens/HomeScreen'

export const routes = [
  ['folders', 'Folders'], ['decks', 'Decks'], ['cards', 'Cards'],
  ['study', 'Study Launcher'], ['practice', 'Custom Practice'],
  ['tags', 'Tags'], ['trash', 'Trash'], ['transfer', 'Import / Export'],
  ['settings', 'Settings'],
] as const

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomeScreen />} />
        {routes.map(([path, title]) => (
          <Route key={path} path={path} element={<PlaceholderScreen title={title} />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
