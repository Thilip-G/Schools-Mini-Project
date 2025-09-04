import { useForm } from "react-hook-form";
import axios from "axios";
import { useState } from "react";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => formData.append(key, data[key]));
    formData.append("image", data.image[0]);

    try {
      const res = await axios.post("http://localhost:5000/api/schools", formData);
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.error || "Error adding school");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add School</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <input {...register("name", { required: true })} placeholder="Name" className="p-2 border" />
        <input {...register("address", { required: true })} placeholder="Address" className="p-2 border" />
        <input {...register("city", { required: true })} placeholder="City" className="p-2 border" />
        <input {...register("state", { required: true })} placeholder="State" className="p-2 border" />
        <input {...register("contact", { required: true })} placeholder="Contact" className="p-2 border" />
        <input {...register("email_id", { required: true, pattern: /^\S+@\S+$/i })} placeholder="Email" className="p-2 border" />
        <input type="file" {...register("image", { required: true })} />
        <button type="submit" className="bg-blue-600 text-white py-2 rounded">Submit</button>
      </form>
      {message && <p className="mt-4 text-green-600">{message}</p>}
    </div>
  );
}
