import React, { useState, useEffect } from 'react';
import EmployeeModal from './EmployeeModal.jsx';    

const API_URL = 'http://localhost:3001/employees';

const HR = () => {
     const [employees, setEmployees] = useState([]);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState(null);

     const [editingIndex, setEditingIndex] = useState(null);
     const [editFormData, setEditFormData] = useState({
          name: '',
          department: '',
          email: ''
     });

     // Fetch employees from JSON server
     useEffect(() => {
          fetchEmployees();
     }, []);

     const fetchEmployees = async () => {
          try {
               setLoading(true);
               const response = await fetch(API_URL);
               if (!response.ok) throw new Error('Failed to fetch employees');
               const data = await response.json();
               setEmployees(data);
               setError(null);
          } catch (err) {
               setError(err.message);
               console.error('Error fetching employees:', err);
          } finally {
               setLoading(false);
          }
     };

     const addEmployee = async (newEmployee) => {
          try {
               const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newEmployee)
               });
               if (!response.ok) throw new Error('Failed to add employee');
               await fetchEmployees();
          } catch (err) {
               setError(err.message);
               console.error('Error adding employee:', err);
          }
     };

     const handleDeleteClick = async (employee) => {
          if (!window.confirm(`Are you sure you want to delete ${employee.name}?`)) return;
          
          try {
               const response = await fetch(`${API_URL}/${employee.id}`, {
                    method: 'DELETE'
               });
               if (!response.ok) throw new Error('Failed to delete employee');
               await fetchEmployees();
          } catch (err) {
               setError(err.message);
               console.error('Error deleting employee:', err);
          }
     };

     // Edit handlers
     const handleEditClick = (employee) => {
          setEditingIndex(employee.id);
          setEditFormData(employee);
     };

     const handleEditChange = (e) => {
          const { name, value } = e.target;
          setEditFormData(prev => ({
               ...prev,
               [name]: value
          }));
     };

     const handleSaveClick = async () => {
          try {
               const response = await fetch(`${API_URL}/${editFormData.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(editFormData)
               });
               if (!response.ok) throw new Error('Failed to update employee');
               await fetchEmployees();
               setEditingIndex(null);
          } catch (err) {
               setError(err.message);
               console.error('Error updating employee:', err);
          }
     };

     const handleCancelClick = () => {
          setEditingIndex(null);
          setEditFormData({ name: '', department: '', email: '' });
     };

console.log(employees);

     return (
          <div className="p-6">
               <h1 className="text-2xl font-bold mb-4">HR Policy</h1>
               
               {error && (
                    <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
                         Error: {error}
                    </div>
               )}

               {loading ? (
                    <div className="text-center py-12">
                         <p className="text-gray-500">Loading employees...</p>
                    </div>
               ) : (
                    <>
                         <EmployeeModal addEmployee={addEmployee} />  

                         {employees.length > 0 && ( 
                              <table className="min-w-full bg-white mt-6 border-collapse">
                                   <thead>
                                        <tr>
                                             <th className="py-2 px-4 border-b">Name</th>
                                             <th className="py-2 px-4 border-b">Department</th>
                                             <th className="py-2 px-4 border-b">Email</th>
                                             <th className="py-2 px-4 border-b">Actions</th>
                                        </tr>
                                   </thead>
                                   <tbody>   
                                        {employees.map((employee) => (
                                             <tr key={employee.id}>
                                                  {editingIndex === employee.id ? (
                                                       <>
                                                            <td className="py-2 px-4 border-b">
                                                                 <input
                                                                      type="text"
                                                                      name="name"
                                                                      value={editFormData.name}
                                                                      onChange={handleEditChange}
                                                                      className="w-full border rounded px-2 py-1"
                                                                 />
                                                            </td>
                                                            <td className="py-2 px-4 border-b">
                                                                 <input
                                                                      type="text"
                                                                      name="department"
                                                                      value={editFormData.department}
                                                                      onChange={handleEditChange}
                                                                      className="w-full border rounded px-2 py-1"
                                                                 />
                                                            </td>
                                                            <td className="py-2 px-4 border-b">
                                                                 <input
                                                                      type="email"
                                                                      name="email"
                                                                      value={editFormData.email}
                                                                      onChange={handleEditChange}
                                                                      className="w-full border rounded px-2 py-1"
                                                                 />
                                                            </td>
                                                            <td className="py-2 px-4 border-b flex gap-2">
                                                                 <button
                                                                      onClick={handleSaveClick}
                                                                      className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600"
                                                                 >
                                                                      Save
                                                                 </button>
                                                                 <button
                                                                      onClick={handleCancelClick}
                                                                      className="bg-gray-500 text-white px-3 py-1 rounded-md hover:bg-gray-600"
                                                                 >
                                                                      Cancel
                                                                 </button>
                                                            </td>
                                                       </>
                                                  ) : (
                                                       <>
                                                            <td className="py-2 px-4 border-b">{employee.name}</td>          
                                                            <td className="py-2 px-4 border-b">{employee.department}</td>
                                                            <td className="py-2 px-4 border-b">{employee.email}</td>
                                                            <td className="py-2 px-4 border-b flex gap-2">
                                                                 <button
                                                                      onClick={() => handleEditClick(employee)}
                                                                      className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600"
                                                                 >
                                                                      Edit
                                                                 </button>
                                                                 <button
                                                                      onClick={() => handleDeleteClick(employee)}
                                                                      className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                                                                 >
                                                                      Delete
                                                                 </button>
                                                            </td>
                                                       </>
                                                  )}
                                             </tr>
                                        ))} 
                                   </tbody>
                              </table>  
                         )}

                         {!loading && employees.length === 0 && (
                              <div className="text-center py-12">
                                   <p className="text-gray-500">No employees found. Add one to get started!</p>
                              </div>
                         )}
                    </>
               )}
          </div>
     )

}


export default HR;

