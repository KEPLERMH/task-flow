
const Select = ({ options, all, ...props }) => {
    return (
        <select {...props} className="border-2 border-text/30 h-10 px-2 rounded-3xl cursor-pointer outline-none w-full min-w-0">
            {all && (<option value="">{all}</option>)}
            {options.map((option) => (<option key={option.value} value={option.value} >{option.label}</option>))}
        </select>
    )
}

export default Select
