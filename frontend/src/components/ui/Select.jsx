
const Select = ({ options, onChange, ...props }) => {
    console.log(options);

    return (
        <select onChange={onChange} {...props} className="border-2 border-text/30 h-10 px-2 rounded-3xl cursor-pointer outline-none w-full min-w-0">
            {options.map((option) => (<option key={option.value} value={option.id} >{option.label}</option>))}
        </select>
    )
}

export default Select
