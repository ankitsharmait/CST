import React from "react";

export default function CreateTicket({ onCreate }) {
  const handleSubmit =(e)=> {
    e.preventDefault();
    const form = e.target;
    const newTicket = {
      id: Date.now(),
      title: form.title.value,
      description: form.description.value,
      priority: form.priority.value,
      status: "Open",
      createdAt: new Date().toLocaleString(),
      comments:[],};
    onCreate(newTicket);
    form.reset();};
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 mb-8 p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Create New Ticket</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
          <input 
            name="title" 
            placeholder="Enter ticket title..." 
            required 
            className="w-full border border-gray-300 p-4 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-lg" 
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea 
            name="description" 
            placeholder="Describe the issue or request..." 
            required 
            rows={4}
            className="w-full border border-gray-300 p-4 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none" 
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
          <select name="priority" className="w-full border border-gray-300 p-4 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        
        <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 font-semibold text-lg">
          🎫 Create Ticket
        </button>
      </form>
    </div>
  );}
