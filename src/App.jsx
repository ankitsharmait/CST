import React, { useState, useEffect } from "react";
import TicketList from "./components/TicketList";
import TicketDetail from "./components/TicketDetail";
import CreateTicket from "./components/CreateTicket";
import Filters from "./components/Filters";
import CommentModal from "./components/CommentModal";
import CommentsView from "./components/CommentsView";

export default function App() {
  
  const [tickets, setTickets] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [commentsTicket, setCommentsTicket] = useState(null);
  const [commentModal, setCommentModal] = useState({
    isOpen: false,
    ticketId: null,
    ticketTitle: "",
  });
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    search: "",
  });
  useEffect(() => {
    const savedTickets = localStorage.getItem("tickets");
    if (savedTickets) {
      setTickets(JSON.parse(savedTickets));
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);


  const handleCreateTicket = (ticket) => {
    const updatedTickets = [ticket, ...tickets];
    setTickets(updatedTickets);
    setShowForm(false);
  };

  
  const updateStatus = (id) => {
    const updatedTickets = tickets.map((ticket) => {
      if (ticket.id === id) {
        let newStatus = "Resolved";
        if (ticket.status === "Open") newStatus = "In Progress";
        else if (ticket.status === "In Progress") newStatus = "Resolved";

        return { ...ticket, status: newStatus };
      }
      return ticket;
    });

    setTickets(updatedTickets);
  };


  const deleteTicket = (id) => {
    const updatedTickets = tickets.filter((ticket) => ticket.id !== id);
    setTickets(updatedTickets);
  };
  
  const addComment = (id, commentText) => {
    const updatedTickets = tickets.map((ticket) => {
      if (ticket.id === id) {
        const newComment = {
          text: commentText,
          time: new Date().toLocaleString(),
        };
        const updatedComments = [...(ticket.comments || []), newComment];
        return { ...ticket, comments: updatedComments };
      }
      return ticket;
    });

    setTickets(updatedTickets);

  
    if (selectedTicket && selectedTicket.id === id) {
      setSelectedTicket(updatedTickets.find((t) => t.id === id));
    }
    if (commentsTicket && commentsTicket.id === id) {
      setCommentsTicket(updatedTickets.find((t) => t.id === id));
    }
  };


  const deleteComment = (ticketId, commentIndex) => {
    const updatedTickets = tickets.map((ticket) => {
      if (ticket.id === ticketId) {
        const updatedComments = ticket.comments.filter(
          (_, index) => index !== commentIndex
        );
        return { ...ticket, comments: updatedComments };
      }
      return ticket;
    });

    setTickets(updatedTickets);

  
    if (selectedTicket && selectedTicket.id === ticketId) {
      setSelectedTicket(updatedTickets.find((t) => t.id === ticketId));
    }
    if (commentsTicket && commentsTicket.id === ticketId) {
      setCommentsTicket(updatedTickets.find((t) => t.id === ticketId));
    }
  };


  const openCommentModal = (ticketId) => {
    const ticket = tickets.find((t) => t.id === ticketId);
    setCommentModal({
      isOpen: true,
      ticketId: ticketId,
      ticketTitle: ticket?.title || "",
    });
  };
  const closeCommentModal = () => {
    setCommentModal({ isOpen: false, ticketId: null, ticketTitle: "" });
  };


  const viewComments = (ticket) => setCommentsTicket(ticket);
  const backFromComments = () => setCommentsTicket(null);

  const filteredTickets = tickets.filter((ticket) => {
    const matchStatus =
      !filters.status || ticket.status === filters.status;
    const matchPriority =
      !filters.priority || ticket.priority === filters.priority;
    const matchSearch = ticket.title
      .toLowerCase()
      .includes(filters.search.toLowerCase());

    return matchStatus && matchPriority && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
     
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="text-center sm:text-left">

            <h1 className="text-3xl sm:text-4xl font-bold leading-relaxed bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
               Support Ticketing System
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">
              Manage and track support tickets efficiently
            </p>
          </div>

          {!selectedTicket && !commentsTicket && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 font-semibold w-full sm:w-auto"
            >
              {showForm ? "✕ Close" : "➕ New Ticket"}
            </button>
          )}
        </div>

      
        {showForm && !selectedTicket && !commentsTicket && (
          <CreateTicket onCreate={handleCreateTicket} />
        )}

    
        {selectedTicket ? (
          <TicketDetail
            ticket={selectedTicket}
            onBack={() => setSelectedTicket(null)}
            onUpdateStatus={updateStatus}
          />
        ) : commentsTicket ? (
          
          <CommentsView
            ticket={commentsTicket}
            onBack={backFromComments}
            onAddComment={addComment}
            onDeleteComment={deleteComment}
            onOpenComment={openCommentModal}
          />
        ) : (
          
          <>
            {!showForm && (
              <>
                <Filters filters={filters} setFilters={setFilters} />
                <TicketList
                  tickets={filteredTickets}
                  onSelect={setSelectedTicket}
                  onUpdateStatus={updateStatus}
                  onDelete={deleteTicket}
                  onViewComments={viewComments}
                />
              </>
            )}
          </>
        )}

      
        <CommentModal
          isOpen={commentModal.isOpen}
          onClose={closeCommentModal}
          onAddComment={addComment}
          ticketId={commentModal.ticketId}
          ticketTitle={commentModal.ticketTitle}
        />
      </div>
    </div>
  );
}
