import { IUser } from '@/interfaces'
import { create, useStore } from 'zustand'

const usersGlobalStore = create((set) => ({
  user: null,
	setUser: (user: IUser)=> set({ user })
}))

export default usersGlobalStore;

export interface IUsersGlobalStore {
	user: IUser|null,
	setUser: (user: IUser) => void
}