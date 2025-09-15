import React from "react";

export default function CommentsView({ ticket, onBack, onAddComment, onDeleteComment, onOpenComment }) {
  return (
    <div className="bg-white/90 backdrop-blur-sm p-4 sm:p-6 lg:p-8 rounded-2xl shadow-xl border border-white/20">
      <button 
        onClick={onBack} 
        className="mb-4 sm:mb-6 text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-2 transition-colors text-sm sm:text-base"
      >
        <span className="text-lg sm:text-xl">←</span> Back to Tickets
      </button>
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3">
          <span className="bg-purple-100 text-purple-600 p-1.5 sm:p-2 rounded-lg text-sm sm:text-base">💬</span>
          <span className="flex items-center gap-2 sm:gap-3">
            Comments
            <span className="bg-purple-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
              {ticket.comments?.length || 0}
            </span>
          </span>
        </h3>
        <button
          onClick={() => onOpenComment(ticket.id)}
          className="px-3 sm:px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-xs sm:text-sm font-medium w-full sm:w-auto"
        >
          Add Comment
        </button>
      </div>

      {ticket.comments && ticket.comments.length > 0 ? (
        <div className="space-y-3 sm:space-y-4">
          {ticket.comments.map((comment, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-3 sm:p-4 lg:p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="bg-purple-500 text-white rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-semibold flex-shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-800 leading-relaxed mb-2 sm:mb-3 text-sm sm:text-base break-words">{comment.text}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 bg-gray-50 px-2 sm:px-3 py-1 rounded-full border">
                      📅 {comment.time}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => onDeleteComment(ticket.id, i)}
                  title="Delete comment"
                  className="text-red-500 hover:text-red-600 p-1 rounded-full hover:bg-red-50 transition-colors flex-shrink-0"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-6 sm:p-8 text-center">
          <div className="text-gray-400 text-3xl sm:text-4xl mb-3 sm:mb-4">💭</div>
          <h4 className="text-base sm:text-lg font-semibold text-gray-600 mb-2">No comments yet</h4>
          <p className="text-gray-500 mb-1 text-sm sm:text-base">This ticket doesn't have any comments.</p>
          <p className="text-xs sm:text-sm text-gray-400">Click "Add Comment" to add the first comment.</p>
        </div>
      )}
    </div>
  );
}

