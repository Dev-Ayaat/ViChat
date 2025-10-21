import React, { useState } from 'react'
import registration from '../../../assets/registration.png'
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
const Registration = () => {
  const auth = getAuth();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState('');
  const [fullNameError, setFullNameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleEmail = (e) => {
    setEmail(e.target.value);
    setEmailError('');
  }
  const handleFullName = (e) => {
    setFullName(e.target.value);
    setFullNameError('');
  }
  const handlePassword = (e) => {
    setPassword(e.target.value);
    setPasswordError('');
  }
  const handleSignup = () => {
    if (!email) {
      setEmailError('Email is required');
    } else {
      if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
        setEmailError('Email is invalid');
      }
    }

    if (!fullName) {
      setFullNameError('Full name is required');
    }

    if (!password) {
      setPasswordError('Password is required');
    } else {
      if (password.length < 6) {
        setPasswordError('Password must be at least 6 characters long');
      } else if (!/\d/.test(password)) {
        setPasswordError('Password must contain at least one number');
      } else if (!/[!@#$%^&*]/.test(password)) {
        setPasswordError('Password must contain at least one special character');
      } else if (!/[A-Z]/.test(password)) {
        setPasswordError('Password must contain at least one uppercase letter');
      }
    }
    if (email && fullName && password && password.length >= 6 && /\d/.test(password) && /[!@#$%^&*]/.test(password) && /[A-Z]/.test(password)) {
      createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          // Signed up 
          const user = userCredential.user;
          // ...
        })
        .catch((error) => {
          console.error(error);
          // ..
        });
    }

  }

    return (
      <div>
        <div className='flex'>
          <div className='w-1/2 font-registration text-primary flex items-center justify-center flex-col'>
            <div>
              <h1 className='font-bold text-[34.4px] leading-[47px] mb-[13px]'>Get started with easily register</h1>
              <p className='text-[20.64px] text-black/50 leading-9 mb-[40px]'>Free register and you can enjoy it</p>
              <div className='flex flex-col gap-14'>
                <div className='relative w-92'>
                  <p className='absolute top-[-22.36px] left-[34.4px] text-[13.34px] leading-4.5 font-semibold text-primary/70 py-3 px-4.5 text-center bg-white'>Email Address</p>
                  <input className='pl-13 py-[26.66px] rounded-lg border-2 border-primary/30 w-92 text-primary font-semibold pleading-9 text-[20.54px] outline-primary'
                    type="email"
                    onChange={handleEmail}
                    value={email}
                    placeholder='Email Address' />
                  <p className='bg-accent px-2 rounded-md mt-2 text-white'>{emailError}</p>
                </div>
                <div className='relative w-92'>
                  <p className='absolute top-[-22.36px] left-[34.4px] text-[13.34px] leading-4.5 font-semibold text-primary/70 py-3 px-8.5 text-center bg-white'>Ful name</p>
                  <input className='pl-13 py-[26.66px] rounded-lg border-2 border-primary/30 w-92 text-primary font-semibold leading-9 text-[20.54px] outline-primary'
                    type="text"
                    onChange={handleFullName}

                    placeholder='Full Name' />
                  <p className='bg-accent px-2 rounded-md mt-2 text-white'>{fullNameError}</p>
                </div>
                <div className='relative w-92'>
                  <p className='absolute top-[-22.36px] left-[34.4px] text-[13.34px] leading-4.5 font-semibold text-primary/70 py-3 px-8.5 text-center bg-white'>Password</p>
                  <input className='pl-13 py-[26.66px] rounded-lg border-2 border-primary/30 w-92 text-primary font-semibold leading-9 text-[20.54px] outline-primary'
                    type="password"
                    onChange={handlePassword}
                    placeholder='Password' />
                  <p className='bg-accent px-2 rounded-md mt-2 text-white'>{passwordError}</p>
                </div>
                <button
                  onClick={handleSignup}
                  className='bg-background text-white p-5 rounded-[86px] w-92 cursor-pointer'>
                  <span className='relative z-10 font-semibold leading-9 text-[20.54px]'>Sign up
                    <span className='absolute -z-10 top-1/2 left-1/2 -translate-1/2 w-[71px] h-6 bg-[#5B36F5]/25 blur-md '></span>
                  </span>
                </button>
              </div>
              <p className='ml-16 mt-9 font-login text-secondary text-[13.34px] leading-4.5'>Already  have an account ? <span className='font-bold text-accent'>Sign I n</span></p>
            </div>
          </div>
          <div className='w-1/2'>
            <img className='h-screen w-full object-cover' src={registration} alt="" />
          </div>
        </div>
      </div>
    )
  }

  export default Registration
