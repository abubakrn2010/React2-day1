
import { Button } from "@/Components/ui/button";
import { Link } from "react-router";

interface User {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  images: {
    imageName: string;
  }[];
}

interface CrudProps {
  data: User[];
  imgapi: string;
  del: (id: number) => void;
  hendleopenedit: (user: User) => void;
}

const Crud = ({ data, imgapi, del, hendleopenedit }: CrudProps) => {
  return (
    <div className="w-full overflow-x-auto rounded-xl shadow-md">

      <table className="w-full border-collapse bg-white text-left">

     <thead className="bg-gray-100">
       <tr>
         <th className="p-4">Image</th>
         <th className="p-4">Name</th>
         <th className="p-4">Description</th>
         <th className="p-4">Status</th>
         <th className="p-4">Actions</th>
       </tr>
     </thead>

     <tbody>
       {data.map((el) => (
         <tr key={el.id} className="border-t">

           <td className="p-4">
     <img src={imgapi + el?.images?.[0]?.imageName} className="h-14 w-14 rounded-lg "/>
           </td>

           <td className="p-4 font-semibold">
     {el.name}
           </td>

           <td className="p-4 text-sm">
     {el.description}
           </td>

           <td className="p-4">
     <p className={el.isCompleted ? "font-semibold text-green-600" : "font-semibold text-red-600"}>
       {el.isCompleted ? "Active" : "Inactive"}
     </p>
           </td>

           <td className="p-4">
     <div className="flex gap-2">

       <Button
         onClick={() => hendleopenedit(el)}
         className="bg-green-600 hover:bg-green-700">
         Edit
       </Button>

       <Button
         onClick={() => del(el.id)}
         className="bg-red-600 hover:bg-red-700">
         Delete
       </Button>

       <Link to={`/revi/${el.id}`}>
  <Button className="bg-blue-600 hover:bg-blue-700">Info</Button>
</Link>

     </div>
           </td>

         </tr>
       ))}
     </tbody>

      </table>

    </div>
  );
};

export default Crud;
