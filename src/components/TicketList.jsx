import React from "react";

export default function TicketList({ tickets, onSelect, onUpdateStatus, onDelete, onViewComments }) {
  return (
    <div className="space-y-4 sm:space-y-6">
      {tickets.map((ticket) => (
        <div key={ticket.id} className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-2 sm:mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                <span className="text-xs sm:text-sm font-medium text-gray-500">#{ticket.id}</span>
                <span
                  className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold text-white ${
                    ticket.priority === "High"
                      ? "bg-red-500"
                      : ticket.priority === "Medium"
                      ? "bg-yellow-500"
                      : "bg-green-500"
                  }`}
                >
                  {ticket.priority}
                </span>
                <span
                  className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold ${
                    ticket.status === "Open"
                      ? "bg-blue-100 text-blue-800"
                      : ticket.status === "In Progress"
                      ? "bg-orange-100 text-orange-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {ticket.status}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1 sm:mb-2 break-words line-clamp-3">
                {ticket.title}
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2 break-words">
                {ticket.description}
              </p>
              <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2 sm:flex-row sm:justify-between">
                <span className="text-[11px] sm:text-xs text-gray-500">Created: {ticket.createdAt}</span>
                <span className="text-[11px] sm:text-xs text-gray-500">Comments: {ticket.comments?.length || 0}</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 pt-4 sm:pt-6 border-t border-gray-200">
            <button 
              onClick={() => onSelect(ticket)} 
              className="px-2 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-[11px] sm:text-sm font-medium"
            >
              <span>View</span>
            </button>
            <button 
              onClick={() => onUpdateStatus(ticket.id)} 
              className="px-2 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-[11px] sm:text-sm font-medium"
            >
              <span>Update</span>
            </button>
            <button 
              onClick={() => onViewComments(ticket)} 
              className="px-2 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-[11px] sm:text-sm font-medium"
            >
              <span>Comments</span>
            </button>
            <button 
              onClick={() => onDelete(ticket.id)} 
              className="px-2 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-[11px] sm:text-sm font-medium"
            >
              <span>Delete</span>
            </button>
          </div>
        </div>
      ))}
      
      {tickets.length === 0 && (
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6 sm:p-10 text-center">
          <div className="text-gray-400 text-5xl sm:text-7xl mb-4 sm:mb-6">🎫</div>
          <h3 className="text-lg sm:text-2xl font-bold text-gray-700 mb-2 sm:mb-3">No tickets found</h3>
          <p className="text-gray-500 text-xs sm:text-base">Create your first ticket to get started!</p>
        </div>
      )}
    </div>
  );
}
