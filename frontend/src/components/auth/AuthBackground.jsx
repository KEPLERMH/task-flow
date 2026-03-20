
const AuthBackground = ({ moveCircle }) => {
    return (
        <div className={`
                    absolute
                    w-[1500px]
                    h-[1500px]
                  bg-primaryPurple
                    rounded-full
                    left-1/2
                    -translate-x-1/2
                    z-1
                    pointer-events-none
                    transition-transform duration-1000 ease-in-out
                    ${moveCircle ? "translate-y-[550px]" : "translate-y-[-1300px]"}

                `}>
        </div>
    )
}

export default AuthBackground
