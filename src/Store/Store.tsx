
import { create } from 'zustand'

export const useCount = create((set) => ({
  count: [
    { id: 1, name: "John Smith", age: 25, email: "john@gmail.com", phone: "+992 900 111 222", city: "Dushanbe", status: "Active", image: "https://i.pravatar.cc/150?img=12" },
    { id: 2, name: "Emma Wilson", age: 22, email: "emma@gmail.com", phone: "+992 900 333 444", city: "Khujand", status: "Inactive", image: "https://i.pravatar.cc/150?img=47" },
    { id: 3, name: "Michael Brown", age: 30, email: "michael@gmail.com", phone: "+992 900 555 666", city: "Kulob", status: "Active", image: "https://i.pravatar.cc/150?img=33" }
  ],

  addData: (user) => set((state) => ({ count: [...state.count, user] })),

  deletedData: (id) => set((state) => ({ count: state.count.filter((e) => e.id !== id) })),

  editData: (user) => set((state) => ({ count: state.count.map((e) => e.id === user.id ? user : e) }))
}))
