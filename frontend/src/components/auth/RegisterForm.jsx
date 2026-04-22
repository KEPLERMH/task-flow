import { UserRound, Lock, Facebook, Twitch, Linkedin, Twitter, Chrome } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../services/authServices";


const RegisterForm = ({ moveCircle, setUser }) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        try {
            const res = await registerUser(data)
            navigate("/dashboard")
            setUser(res.data.user)
        } catch (error) {
            console.log(error)
        }

        reset();
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)} className={` w-full flex flex-col gap-5 justify-start items-center overflow-hidden  transition-all duration-500
            ${moveCircle ? "-translate-y-[85%] opacity-100" : "-translate-y-[120%] opacity-0"}`}
        >

            <h1 className="font-bold text-center text-4xl mb-3">Inscribirse</h1>

            <div className=" w-full max-w-95  h-13.5 py-2 px-1.5 rounded-3xl font-medium text-xl grid grid-cols-[1fr_5fr] place-items-center bg-neutral-200/60 relative">
                <UserRound className=" text-neutral-400" />
                <input
                    type="text"
                    id="name"
                    placeholder="Name"
                    className=" w-full border-none outline-none placeholder:text-neutral-400 placeholder:text-lg"
                    {...register("name", { required: "Name is required" })}
                />
                {errors.name && (<p className="absolute right-0 translate-x-30  text-red text-xs">{errors.name.message}</p>)}
            </div>
            <div className=" w-full max-w-95  h-13.5 py-2 px-1.5 rounded-3xl font-medium text-xl grid grid-cols-[1fr_5fr] place-items-center bg-neutral-200/60 relative">
                <UserRound className=" text-neutral-400" />
                <input
                    type="email"
                    id="email"
                    placeholder="Email"
                    className=" w-full border-none outline-none placeholder:text-neutral-400 placeholder:text-lg"
                    {...register("email", { required: "Email is required" })}
                />
                {errors.email && (<p className="absolute right-0 translate-x-30  text-red text-xs">{errors.email.message}</p>)}
            </div>
            <div className=" w-full max-w-95 h-13.5 py-2 px-1.5 rounded-3xl font-medium text-xl grid grid-cols-[1fr_5fr] place-items-center bg-neutral-200/60 relative">
                <Lock className="text-neutral-400" />
                <input type="password" id="password" placeholder="Password" {...register("password", { required: "Password is required" })}
                    className=" w-full border-none outline-none placeholder:text-neutral-400 placeholder:text-lg "

                />
                {errors.password && (<p className="absolute right-0 translate-x-36  text-red text-xs">{errors.password.message}</p>)}
            </div>

            <button type="submit" className="border px-12 py-3 rounded-full bg-primaryPurple  text-lg font-medium text-white cursor-pointer">LOGIN</button>

            <div className="space-y-6">
                <p>O Iniciar sesion con plataformas sociales</p>
                <ul className="flex justify-center gap-3 ">
                    <li className="group border rounded-full p-3 cursor-pointer hover:border-primaryPurple transition-colors transition-border duration-300 ease-in"><Facebook className="h-5 w-5 group-hover:text-primaryPurple transition-colors transition-border duration-300 ease-in" /></li>
                    <li className="group border rounded-full p-3 cursor-pointer hover:border-primaryPurple transition-colors transition-border duration-300 ease-in"><Twitter className="h-5 w-5 group-hover:text-primaryPurple transition-colors transition-border duration-300 ease-in" /></li>
                    <li className="group border rounded-full p-3 cursor-pointer hover:border-primaryPurple transition-colors transition-border duration-300 ease-in"><Chrome className="h-5 w-5 group-hover:text-primaryPurple transition-colors transition-border duration-300 ease-in" /></li>
                    <li className="group border rounded-full p-3 cursor-pointer hover:border-primaryPurple transition-colors transition-border duration-300 ease-in"><Linkedin className="h-5 w-5 group-hover:text-primaryPurple transition-colors transition-border duration-300 ease-in" /></li>
                </ul>
            </div>
        </form>
    )
}

export default RegisterForm
