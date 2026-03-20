
import AuthBackground from '../components/auth/AuthBackground';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from './../components/auth/RegisterForm';
import AuthPanel from '../components/auth/AuthPanel';
import { useState } from 'react';

const AuthLayouth = ({ setUser }) => {
    const [moveCircle, setMoveCircle] = useState(false);
    return (
        <div className="relative w-full min-h-screen overflow-hidden">
            <AuthBackground moveCircle={moveCircle} />
            <div className=" absolute w-full h-full top-0 left-0">
                <div className="h-full  pb-4 pt-12">
                    {/* login */}
                    <LoginForm moveCircle={moveCircle} setUser={setUser} />
                    {/* register */}
                    <RegisterForm moveCircle={moveCircle} setUser={setUser} />

                </div>
            </div>
            <AuthPanel moveCircle={moveCircle} setMoveCircle={setMoveCircle} />
        </div>
    )
}

export default AuthLayouth
