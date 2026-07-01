import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// 1. Validation Schema
const schema = yup.object().shape({
  name: yup.string().min(3, "მინიმუმ 3 სიმბოლო").required("სახელი სავალდებულოა"),
  phone: yup
    .string()
    .matches(/^[0-9]+$/, "მხოლოდ ციფრები")
    .required("ტელეფონი სავალდებულოა"),
  message: yup
    .string()
    .min(10, "მინიმუმ 10 სიმბოლო")
    .required("შეტყობინება სავალდებულოა"),
});

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
    alert("შეტყობინება წარმატებით გაიგზავნა!");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-3">
      <h2>Contact Form</h2>

      <div>
        <input
          {...register("name")}
          placeholder="Name"
          className="border p-2"
        />
        <p className="text-red-500">{errors.name?.message}</p>
      </div>

      <div>
        <input
          {...register("phone")}
          placeholder="Phone"
          className="border p-2"
        />
        <p className="text-red-500">{errors.phone?.message}</p>
      </div>

      <div>
        <textarea
          {...register("message")}
          placeholder="Message"
          className="border p-2"
        />
        <p className="text-red-500">{errors.message?.message}</p>
      </div>

      <button type="submit" className="bg-blue-500 text-white px-4 py-2">
        Send
      </button>
    </form>
  );
}
