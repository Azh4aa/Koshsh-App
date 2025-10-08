import React, { useState } from 'react';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase'; // This imports the auth service we created

interface LoginProps {
  onLoginSuccess: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); // Clear any old error messages

    try {
      // This is the magic part: it sends the email and password to Firebase securely.
      await signInWithEmailAndPassword(auth, email, password);

      // If Firebase says the login is correct, we call the function to show the app.
      onLoginSuccess();

    } catch (firebaseError: any) {
      // If Firebase says the login is wrong, we show an error.
      setError('Login failed. Please check your email and password.');
      console.error("Firebase login error:", firebaseError);
    }
  };

  // This is the HTML form for the login page.
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#0A192F] flex items-center justify-center p-4 custom-bg">
      <div className="w-full max-w-md">
        <div className="bg-white/80 dark:bg-[#0A192F]/80 backdrop-blur-lg p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-blue-800/50 shadow-2xl">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-gray-100">Welcome</h1>
            <p className="text-sm text-slate-500 dark:text-gray-400">Please log in to continue</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-gray-300 mb-1">Email</label>
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-100 dark:bg-gray-800 border border-slate-300 dark:border-blue-900 rounded-md py-2 px-3 text-slate-800 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-gray-300 mb-1">Password</label>
              <input
                type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-100 dark:bg-gray-800 border border-slate-300 dark:border-blue-900 rounded-md py-2 px-3 text-slate-800 dark:text-white"
                required
              />
            </div>
            {error && <p className="text-sm text-rose-500 text-center">{error}</p>}
            <button type="submit" className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-500 transition-colors">
              Log In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;