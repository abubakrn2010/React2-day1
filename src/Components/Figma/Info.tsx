
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Button } from "@/Components/ui/button";

type User = {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  images: {
    id: number;
    imageName: string;
  }[];
};

const Info = () => {
  const { id } = useParams();
  const api = "https://to-dos-api.softclub.tj/api/to-dos";
  const imgapi = "https://to-dos-api.softclub.tj/images/";

  const [user, setuser] = useState<User | null>(null);

  async function getUser() {
    try {
      const { data } = await axios.get(`${api}/${id}`);
      setuser(data.data ?? data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteImage(imageId: number) {
    try {
      await axios.delete(`${api}/images/${imageId}`);
      getUser();
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getUser();
  }, [id]);

  if (!user) return <h1>No user </h1>;

  return (
    <div className="p-5 ">
      <h1 className="mb-5 text-2xl font-bold">User Info</h1>

      <p>Name: {user.name}</p>
      <p>Description: {user.description}</p>
      <p>Status: {user.isCompleted ? "Active" : "Inactive"}</p>

      <h2 className="my-5 text-xl font-bold">Images</h2>

      <div className="flex flex-wrap gap-5">
        {user.images?.map((img) => (
          <div key={img.id}>
            <img src={imgapi + img.imageName} className="h-32 w-32 object-cover" />
            <p>Image ID: {img.id}</p>
            <Button onClick={() => deleteImage(img.id)} className="bg-red-600">
              Delete
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Info;
