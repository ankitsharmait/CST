import React from "react";

export default function TicketDetail({ ticket, onBack }) {
  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl border border-white/20">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="mb-6 text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2 transition-colors"
      >
        <span className="text-xl">←</span> Back to Tickets
      </button>

      {/* Title + Status */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
          {ticket.title}
        </h2>
        <span
          className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold ${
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

      {/* Description */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 mb-6">
        <p className="text-gray-700 leading-relaxed">{ticket.description}</p>
      </div>

      {/* Details Card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-md">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Ticket ID */}
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">Ticket ID</p>
            <p className="text-gray-900 font-semibold"># {ticket.id}</p>
          </div>
          {/* Created At */}
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">Created</p>
            <p className="text-gray-900 font-semibold">{ticket.createdAt}</p>
          </div>
          {/* Priority */}
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">Priority</p>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-white text-xs font-semibold ${
                ticket.priority === "High"
                  ? "bg-red-500"
                  : ticket.priority === "Medium"
                  ? "bg-yellow-500"
                  : "bg-green-500"
              }`}
            >
              {ticket.priority}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
