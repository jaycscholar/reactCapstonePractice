import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
     const navigate = useNavigate();
     const [formData, setFormData] = useState({
          email: '',
          password: ''
     });

     const [errors, setErrors] = useState({});
     const [isLoading, setIsLoading] = useState(false);
     const [loginSuccess, setLoginSuccess] = useState(false);

     const handleChange = (e) => {
          const { name, value } = e.target;
          setFormData(prev => ({
               ...prev,
               [name]: value
          }));
          // Clear error for this field when user starts typing
          if (errors[name]) {
               setErrors(prev => ({
                    ...prev,
                    [name]: ''
               }));
          }
     };

     const validateForm = () => {
          const newErrors = {};

          if (!formData.email.trim()) {
               newErrors.email = 'Email is required';
          } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
               newErrors.email = 'Please enter a valid email';
          }

          if (!formData.password.trim()) {
               newErrors.password = 'Password is required';
          } else if (formData.password.length < 6) {
               newErrors.password = 'Password must be at least 6 characters';
          }

          return newErrors;
     };

     const handleSubmit = (e) => {
          e.preventDefault();
          setIsLoading(true);
          setLoginSuccess(false);

          const newErrors = validateForm();
          if (Object.keys(newErrors).length > 0) {
               setErrors(newErrors);
               setIsLoading(false);
               return;
          }

          // Simulate API call
          setTimeout(() => {
               console.log('Login successful with:', formData);
               setLoginSuccess(true);
               setIsLoading(false);
               // Reset form
               setFormData({ email: '', password: '' });
               setErrors({});
               
               // Redirect to HR page after 1.5 seconds
               setTimeout(() => {
                    navigate('/hr');
               }, 1500);
          }, 1000);
     };

     return (
          <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
               <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
                    <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Login</h1>

                    {loginSuccess && (
                         <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md">
                              ✓ Login successful! Redirecting...
                         </div>
                    )}

                    <form onSubmit={handleSubmit}>
                         <div className="mb-4">
                              <label className="block text-gray-700 font-semibold mb-2">Email</label>
                              <input
                                   type="email"
                                   name="email"
                                   value={formData.email}
                                   onChange={handleChange}
                                   className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition ${
                                        errors.email
                                             ? 'border-red-500 focus:ring-red-500'
                                             : 'border-gray-300 focus:ring-blue-500'
                                   }`}
                                   placeholder="Enter your email"
                              />
                              {errors.email && (
                                   <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                              )}
                         </div>

                         <div className="mb-6">
                              <label className="block text-gray-700 font-semibold mb-2">Password</label>
                              <input
                                   type="password"
                                   name="password"
                                   value={formData.password}
                                   onChange={handleChange}
                                   className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition ${
                                        errors.password
                                             ? 'border-red-500 focus:ring-red-500'
                                             : 'border-gray-300 focus:ring-blue-500'
                                   }`}
                                   placeholder="Enter your password"
                              />
                              {errors.password && (
                                   <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                              )}
                         </div>

                         <button
                              type="submit"
                              disabled={isLoading}
                              className={`w-full py-2 px-4 rounded-lg font-semibold text-white transition ${
                                   isLoading
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-blue-600 hover:bg-blue-700'
                              }`}
                         >
                              {isLoading ? 'Logging in...' : 'Login'}
                         </button>
                    </form>

                    <p className="text-center text-gray-600 text-sm mt-4">
                         Demo credentials: any email and password (min 6 chars)
                    </p>
               </div>
          </div>
     );
};

export default Login;
