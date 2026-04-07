import { X } from "lucide-react"
import Select from "./Select"
import { TASK_PRIORITY, TASK_STATUS, STATUS_TO_ID, PRIORITY_TO_ID } from "../../constants/taskOptions"
import FormField from "./FormField"
import { useForm } from "react-hook-form"
import { createTask } from "../../services/taskService"
import { useEffect } from "react"

const TaskForm = ({ onClose, setUser, reload, taskEditing, onSubmit }) => {
    const { register, handleSubmit, reset, control, formState: { isSubmitting } } = useForm({ defaultValues: { status_id: 1, priority_id: 1 } });



    const formatEditingData = (dateString) => {
        return dateString.split("T")[0];
    }

    useEffect(() => {

        if (taskEditing) {

            reset({
                title: taskEditing.title,
                description: taskEditing.description,
                due_date: formatEditingData(taskEditing.due_date),
                priority_id: Number(PRIORITY_TO_ID[taskEditing.priority]),
                status_id: Number(STATUS_TO_ID[taskEditing.status]),
            });
        } else {
            reset({
                title: "",
                description: "",
                due_date: "",
                status_id: 1,
                priority_id: 1
            });
        }
    }, [taskEditing, reset])

    return (
        <form onSubmit={handleSubmit(onSubmit)} className=" relative bg-white text-black w-[90%] max-w-lg rounded-2xl overflow-hidden">
            <header className="p-4 border-b border-black/10 flex items-center justify-between">
                <h1 className="font-medium">{taskEditing ? "Edit Task" : "New Task"}</h1>
                <button onClick={onClose} aria-label="Close form" className=" p-2 rounded-xl hover:bg-black/10 cursor-pointer"><X className="w-5 h-5" /></button>
            </header>
            <section className="p-4 flex flex-col  gap-3">
                <FormField
                    label="Task Title"
                    name="title"
                    placeholder="Enter the title task..."
                    register={register}
                    control={control}
                />

                <FormField
                    label="Description"
                    name="description"
                    rows="4"
                    as="textarea"
                    placeholder="Enter the text description..."
                    register={register}
                    control={control}
                />

                <div className="grid grid-cols-2 gap-4">

                    <FormField
                        label="Status"
                        name="status_id"
                        as={Select}
                        control={control}
                        options={TASK_STATUS}
                    />

                    <FormField
                        label="Priority"
                        name="priority_id"
                        as={Select}
                        control={control}
                        options={TASK_PRIORITY}
                    />
                </div>

                <FormField
                    label="Due Date"
                    name="due_date"
                    type="date"
                    register={register}
                    control={control}
                />
            </section>
            <footer className="grid grid-cols-2 gap-3 p-4 mt-2">
                <button type="button" onClick={onClose} className="flex-1 border border-black/20 py-2 rounded-xl hover:bg-black/3">Cancel</button>
                {taskEditing === null ? (
                    <button type="submit" disabled={isSubmitting} className="flex-1 border border-black/20 py-2 rounded-xl text-white bg-primaryPurple hover:bg-primaryPurple-hover">Create Task</button>
                ) : (
                    <button type="submit" disabled={isSubmitting} className="flex-1 border border-black/20 py-2 rounded-xl text-white bg-primaryPurple hover:bg-primaryPurple-hover">Update Task</button>
                )}
            </footer>
        </form>
    )
}

export default TaskForm
