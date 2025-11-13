import React, { useState } from 'react';

const EmployeeModal = ({addEmployee}) => {
     const [isOpen, setIsOpen] = useState(false);

     const [formData, setFormData] = useState({
           name: '',
           department: '',
           email: ''
     });

     const handleOpen = () => setIsOpen(true);
     const handleClose = () => {
          setIsOpen(false);
          resetForm();
     }

     const resetForm = () => {
          setFormData({
               name: '',
               department: '',
               email: ''
          });
     }

     const handleChange = (e) => {
          const { name, value } = e.target;
          setFormData(prev => ({
               ...prev,
               [name]: value
          }));
     }

     const handleSubmit = (e) => {
          e.preventDefault();
          const { name, department, email } = formData;    
          if (name && department && email) {
               addEmployee(formData);
               resetForm();
               handleClose();
          } else {
               alert('Please fill in all fields.');    
          }
     }

     return ( 
          <div>
               <button onClick={handleOpen} 
                    className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
                    Add Employee
               </button>

               {isOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                         <div className="bg-white rounded-lg p-6 w-96">
                              <h2 className="text-2xl font-bold mb-4">Add Employee</h2>
                              <form onSubmit={handleSubmit}>
                                   <div className="mb-4">
                                        <label className="block text-sm font-medium mb-1">Name</label>
                                        <input
                                             type="text"
                                             name="name"
                                             value={formData.name}
                                             onChange={handleChange}
                                             className="w-full border rounded-md px-3 py-2"
                                        />
                                   </div>
                                   <div className="mb-4">
                                        <label className="block text-sm font-medium mb-1">Department</label>
                                        <input
                                             type="text"
                                             name="department"
                                             value={formData.department}
                                             onChange={handleChange}
                                             className="w-full border rounded-md px-3 py-2"
                                        />
                                   </div>
                                   <div className="mb-4">
                                        <label className="block text-sm font-medium mb-1">Email</label>
                                        <input
                                             type="email"
                                             name="email"
                                             value={formData.email}
                                             onChange={handleChange}
                                             className="w-full border rounded-md px-3 py-2"
                                        />
                                   </div>
                                   <div className="flex gap-2">
                                        <button
                                             type="submit"
                                             className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
                                        >
                                             Add
                                        </button>
                                        <button
                                             type="button"
                                             onClick={handleClose}
                                             className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
                                        >
                                             Cancel
                                        </button>
                                   </div>
                              </form>
                         </div>
                    </div>
               )}
          </div> 
     )
}

export default EmployeeModal;

