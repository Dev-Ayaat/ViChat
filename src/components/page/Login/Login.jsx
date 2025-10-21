import React, { useState } from 'react'
import google from '../../../assets/google.png'
import login from '../../../assets/login.png'
import { FaEye, FaEyeSlash } from "react-icons/fa";
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);

    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');

    const handleEmail = (e) => {
        setEmail(e.target.value);
        setEmailError('');
    }
    const handlePassword = (e) => {
        setPassword(e.target.value);
        setPasswordError('');
    }
    const handleSignup = () => {
        console.log('Signing up with email:', email);
        if (!email) {
            setEmailError('Email is required');
        }
        if (!password) {
            setPasswordError('Password is required');
        }
    }
    return (
        <div>
            <div className='flex'>
                <div className='w-1/2 font-login text-secondary flex items-center justify-center flex-col'>
                    <div>
                        <h1 className='font-bold text-[33.4px] leading-[47px] mb-[29.78px]'>Login to your account!</h1>
                        <div className='flex gap-2 items-center border border-secondary/30 w-55 pl-7.5 py-5.5 rounded-lg mb-14 cursor-pointer'>
                            <img className='w-[19.26px] h-[19.26px]' src={google} alt="" />
                            <p className='text-secondary text-[13.34px] leading-4.5 font-semibold'> Login with Google</p>
                        </div>
                        <div className=' '>
                            <div className='flex flex-col items-start'>
                                <p className='text-[13.34px] leading-4.5 text-secondary/50 pb-4 text-center bg-white'>Email Address</p>
                                <input className='border-b border-secondary/30 w-92 pb-4.5 text-secondary font-semibold leading-9 text-[20.54px] outline-0'
                                    type="email"
                                    onChange={handleEmail}
                                    value={email}
                                    placeholder='Your Email Address' />
                                <p className='bg-accent px-2 rounded-md mt-2 mb-[60px] text-white'>{emailError}</p>
                            </div>

                            <div className='relative flex flex-col items-start'>
                                <p className='text-[13.34px] leading-4.5 text-secondary/50 pb-4 text-center bg-white'>Password</p>
                                <input className='border-b border-secondary/30 w-92 pb-4.5 text-secondary font-semibold leading-9 text-[20.54px] outline-0'
                                    type={show ? "text" : "password"}
                                    onChange={handlePassword}
                                    value={password}
                                    placeholder='Password' />
                                <div className='absolute top-[40%] right-[15%] translate-y-[-50%] cursor-pointer text-secondary'>
                                    {
                                        show ? <FaEye onClick={() => setShow(!show)} /> : <FaEyeSlash onClick={() => setShow(!show)} />
                                    }
                                </div>
                                <p className='bg-accent px-2 rounded-md mt-2 mb-[55px] text-white'>{passwordError}</p>
                            </div>
                            <button
                                onClick={handleSignup}
                                className='bg-background text-white p-5 rounded-[8.71px] w-106'>
                                <span className='font-semibold leading-9 text-[20.54px]'>Login to Continue
                                </span>
                            </button>
                        </div>
                        <p className='ml-16 mt-9 font-login text-secondary text-[13.34px] leading-4.5'>Don’t have an account ? <span className='font-bold text-accent'>Sign up </span></p>
                    </div>
                </div>
                <div className='w-1/2'>
                    <img className='h-screen w-full object-cover' src={login} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Login