
const Button = ({ children, disabled, ...props }) => {
    // console.log(disabled())  
    return (
        <button {...props} disabled={disabled} className=" border border-black/10 bg-black/10 h-8 w-8 rounded-[10px] flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-30 ">
            {children}
        </button>
    )
}

export default Button
