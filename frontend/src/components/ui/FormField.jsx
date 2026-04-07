import { Controller, useFormState } from "react-hook-form";
import Select from "./Select"


const FormField = ({ label, type = "text", name, placeholder, as = "input", register, control, ...props }) => {
    const { errors } = useFormState({ control, name })
    const Component = as;
    const isHTML = typeof Component === "string";

    const rules = {
        required: "The field is required",
        ...(name === "title" || name === "desc" && {
            minLength: { value: 4, message: "min length is 4" }
        }
        )
    }

    return (
        <div className="flex flex-col gap-0.5">
            <label htmlFor={name}>{label}</label>
            {isHTML ? (
                <Component
                    type={type}
                    id={name}
                    {...register(name, rules)}
                    className=" border-2 border-black/20 focus:border-primaryPurple/60 focus:outline-none py-2 px-3 rounded-xl "
                    {...props}
                />
            ) : (
                <Controller
                    name={name}
                    control={control}
                    rules={rules}
                    render={({ field }) => <Component {...field} {...props} />}
                />
            )
            }
            {errors[name] && (<p className="text-xs text-red">{errors[name].message}</p>)}
        </div>
    )
}

export default FormField
