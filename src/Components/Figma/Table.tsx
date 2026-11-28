
import { useReducer, useState } from "react";
import Modal from "../../Modal";

export const initialState = {
  data: [
    { id: 1, name: "Ahmad", age: 22, job: "Developer", country: "Tajikistan", status: true },
    { id: 2, name: "Ali", age: 25, job: "Designer", country: "Uzbekistan", status: false },
    { id: 3, name: "Karim", age: 20, job: "Teacher", country: "USA", status: true },
    { id: 4, name: "Said", age: 28, job: "Engineer", country: "Russia", status: false },
    { id: 5, name: "Rustam", age: 24, job: "Doctor", country: "Germany", status: true }
  ]
};

export function reduser(state: typeof initialState, action: any) {
  if (action.key == "delete") {
    return { ...state, data: state.data.filter((el) => el.id != action.value) };
  }

  if (action.key == "edit") {
    return { ...state, data: state.data.map((el) => el.id == action.value.id ? action.value : el) };
  }

  if (action.key == "add") {
    return { ...state, data: [...state.data, action.value] };
  }

  return state;
}

const App = () => {
  const [state, dispatch] = useReducer(reduser, initialState);
  const [modaladd, setmodaladd] = useState(false);
  const [modaledit, setmodaledit] = useState(false);
  const [elem, setelem] = useState({ id: 0, name: "", age: 0, job: "", country: "", status: false });

  const AddSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let obj = {
      id: Date.now(),
      name: e.currentTarget.name.value,
      age: Number(e.currentTarget.age.value),
      job: e.currentTarget.job.value,
      country: e.currentTarget.country.value,
      status: false
    };

    dispatch({ key: "add", value: obj });
    setmodaladd(false);
    e.currentTarget.reset();
  };

  const EditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let obj = {
      id: elem.id,
      name: e.currentTarget.name.value,
      age: Number(e.currentTarget.age.value),
      job: e.currentTarget.job.value,
      country: e.currentTarget.country.value,
      status: elem.status
    };

    dispatch({ key: "edit", value: obj });
    setmodaledit(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex justify-between">
          <h1 className="text-2xl font-bold">Users</h1>
          <button onClick={() => setmodaladd(true)} className="rounded-lg bg-green-600 px-5 py-3 text-white">+ Add User</button>
        </div>

        <Modal open={modaladd}>
          <h2 className="mb-5 text-xl font-bold">Add New User</h2>
          <form onSubmit={AddSubmit} className="grid gap-4">
            <input name="name" className="w-full rounded-lg border px-4 py-3" type="text" placeholder="Name" required />
            <input name="age" className="w-full rounded-lg border px-4 py-3" type="number" placeholder="Age" required />
            <input name="job" className="w-full rounded-lg border px-4 py-3" type="text" placeholder="Job" required />
            <input name="country" className="w-full rounded-lg border px-4 py-3" type="text" placeholder="Country" required />

            <div className="flex gap-3">
              <button type="submit" className="flex-1 rounded-lg bg-green-600 py-3 text-white">Add User</button>
              <button type="button" onClick={() => setmodaladd(false)} className="flex-1 rounded-lg bg-gray-200 py-3">Cancel</button>
            </div>
          </form>
        </Modal>

        <Modal open={modaledit}>
          <h2 className="mb-5 text-xl font-bold">Edit User</h2>
          <form key={elem.id} onSubmit={EditSubmit} className="grid gap-4">
            <input defaultValue={elem.name} name="name" className="w-full rounded-lg border px-4 py-3" type="text" placeholder="Name" required />
            <input defaultValue={elem.age} name="age" className="w-full rounded-lg border px-4 py-3" type="number" placeholder="Age" required />
            <input defaultValue={elem.job} name="job" className="w-full rounded-lg border px-4 py-3" type="text" placeholder="Job" required />
            <input defaultValue={elem.country} name="country" className="w-full rounded-lg border px-4 py-3" type="text" placeholder="Country" required />

            <div className="flex gap-3">
              <button type="submit" className="flex-1 rounded-lg bg-green-600 py-3 text-white">Save Changes</button>
              <button type="button" onClick={() => setmodaledit(false)} className="flex-1 rounded-lg bg-gray-200 py-3">Cancel</button>
            </div>
          </form>
        </Modal>

        <div className="grid gap-4">
          {state.data.map((el) => (
            <div key={el.id} className="flex items-center justify-between rounded-lg bg-white p-5 shadow">
              <div>
                <h1 className="text-xl font-bold">{el.name}</h1>
                <p>Age: {el.age}</p>
                <p>Job: {el.job}</p>
                <p>Country: {el.country}</p>
                <h2>{el.status ? "Active" : "Inactive"}</h2>
            
                <button onClick={() => { setelem(el); setmodaledit(true); }} className="rounded-lg bg-blue-600 px-4 py-2 text-white">Edit</button>
                <button onClick={() => dispatch({ key: "delete", value: el.id })} className="rounded-lg bg-red-600 px-4 py-2 text-white">Delete</button>
                <input type="checkbox" checked={el.status} onChange={() => dispatch({ key: "edit", value: { ...el, status: !el.status } })} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
