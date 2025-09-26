import React, { useState } from 'react';

const TicketCard = ({ ticket, onAddToProgress }) => {
  const [buttonStatus, setButtonStatus] = useState('Open');

  const handleButtonClick = (e) => {
    e.stopPropagation(); // Prevent card click
    
    if (buttonStatus === 'Open') {
      setButtonStatus('In-Progress');
      onAddToProgress(ticket);
    }
  };

  const getButtonColor = (status) => {
    switch (status) {
      case 'Open':
        return 'bg-[#02A53B] hover:bg-[#028a32] text-white';
      case 'In-Progress':
        return 'bg-[#FEBB0C] hover:bg-[#e5a90b] text-white';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return '#F83044';
      case 'medium':
        return '#FEBB0C';
      case 'low':
        return '#02A53B';
      case 'critical':
        return '#F83044';
      default:
        return '#6B7280';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {ticket.title}
        </h3>
        <button 
          onClick={handleButtonClick}
          className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${getButtonColor(buttonStatus)}`}
        >
          {buttonStatus}
        </button>
      </div>
      
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {ticket.description}
      </p>
      
      <div className="text-xs text-gray-600 mb-3 flex items-center justify-between flex-wrap">
        <div className="flex items-center">
          <span className="font-medium">#{ticket.id.toString().padStart(4, '0')}</span>
          <span 
            className="ml-2 font-medium"
            style={{ color: getPriorityColor(ticket.priority) }}
          >
            {ticket.priority.toUpperCase()} PRIORITY
          </span>
        </div>
        <div className="flex items-center">
          <span className="font-medium mr-2">{ticket.customer}</span>
          <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="font-medium">{formatDate(ticket.createdAt)}</span>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="text-xs text-gray-500 text-center">
          Click the button to change status
        </div>
      </div>
    </div>
  );
};

export default TicketCard;