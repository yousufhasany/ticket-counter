import { useState } from 'react';
import { toast } from 'react-toastify';
import { ticketsData } from '../data/ticketsData';

export const useTicketManager = () => {
  const [tickets, setTickets] = useState(ticketsData);
  const [inProgressTickets, setInProgressTickets] = useState([]);
  const [resolvedTickets, setResolvedTickets] = useState([]);

  const handleAddToProgress = (ticket) => {
    // Check if ticket is already in progress
    if (inProgressTickets.find(t => t.id === ticket.id)) {
      toast.warn('This ticket is already in progress!');
      return;
    }

    // Add to in progress
    setInProgressTickets(prev => [...prev, ticket]);
    
    // Show success notification
    toast.success(`"${ticket.title}" added to Task Status!`);
  };

  const handleCompleteTask = (ticket) => {
    // Remove from in progress
    setInProgressTickets(prev => prev.filter(t => t.id !== ticket.id));
    
    // Add to resolved
    setResolvedTickets(prev => [...prev, { 
      ...ticket, 
      status: 'Resolved', 
      resolvedAt: new Date().toISOString() 
    }]);
    
    // Remove from main tickets list
    setTickets(prev => prev.filter(t => t.id !== ticket.id));
    
    // Show success notification
    toast.success(`"${ticket.title}" has been completed and resolved!`);
  };

  const handleRemoveResolved = (ticketId) => {
    // Remove from resolved tickets
    setResolvedTickets(prev => prev.filter(t => t.id !== ticketId));
    
    // Show notification
    toast.success('Your ticket is removed');
  };

  return {
    tickets,
    inProgressTickets,
    resolvedTickets,
    handleAddToProgress,
    handleCompleteTask,
    handleRemoveResolved
  };
};