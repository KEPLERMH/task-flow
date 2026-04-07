
const MainHeader = ({ title, description }) => {
    return (
        <header className="space-y-2">
            <h1 className='font-medium text-2xl'>{title}</h1>
            <p className='text-sm text-second'>{description}</p>
        </header>
    )
}

export default MainHeader
