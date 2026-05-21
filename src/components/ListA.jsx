import { useListofPlayers } from '../store/useStore'

const ListA = () => {
  const { getPlayers } = useListofPlayers()

  const players = getPlayers()

  return (
    <ul>
      {players.map((player, index) => (
        <li key={index}>{player}</li>
      ))}
    </ul>
  )
}

export { ListA }
