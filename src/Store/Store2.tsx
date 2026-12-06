
import { create } from 'zustand'
import axios from 'axios'

let api = 'https://6aacc6f6a2413bf0ec1102d3.mockapi.io/data2'

export const useData = create((set, get) => ({
  data: [],

  getData: async () => {
    try {
      let { data } = await axios.get(api)
      set(() => ({ data: data }))
    } catch (error) {
      console.error(error)
    }
  },

  deletedData: async (id) => {
    try {
      await axios.delete(api + '/' + id)
      get().getData()
    } catch (error) {
      console.error(error)
    }
  },

  addData: async (user) => {
    try {
      await axios.post(api, user)
      get().getData()
    } catch (error) {
      console.error(error)
    }
  },

  editData: async (user) => {
    try {
      await axios.put(api + '/' + user.id, user)
      get().getData()
    } catch (error) {
      console.error(error)
    }
  }
}))
