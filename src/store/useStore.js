import { create } from 'zustand'

const useListofPlayers = create((set, get) => ({
  players: ['John', 'Jane', 'Doe', 'Smith'],
  getPlayers: () => get().players
}))

export { useListofPlayers }
