import React from 'react'

const AuthPanel = ({ moveCircle, setMoveCircle }) => {
    return (
        <div className="absolute w-full h-full top-0 left-0 grid grid-cols-1 grid-rows-[1fr_2fr_1fr] text-white overflow-hidden pointer-events-none z-2">

            {!moveCircle && (
                <div className=" flex flex-col justify-center items-center gap-2">
                    <h1 className="font-medium text-xl">Nuevo Aqui ?</h1>
                    <p className="text-center text-xs">Organiza tus tareas de forma personalizada con TodoTask!</p>
                    <button onClick={() => setMoveCircle(!moveCircle)} to="#" className="border-2 px-4 py-2 rounded-full text-sm font-medium cursor-pointer pointer-events-auto">INSCRIBIRSE</button>
                </div>
            )}
            {moveCircle && (
                <div className=" row-start-3 row-end-4 border-black flex flex-col justify-center items-center gap-2">
                    <h1 className="font-medium text-xl">Uno de nosotros</h1>
                    <p className="text-center text-xs">Organiza tus tareas de forma personalizada con TodOtASK!</p>
                    <button onClick={() => setMoveCircle(!moveCircle)} className="border-2 px-4 py-2 rounded-full text-sm font-medium cursor-pointer pointer-events-auto">INICIAR SESION</button>
                </div>
            )}

        </div>
    )
}

export default AuthPanel
