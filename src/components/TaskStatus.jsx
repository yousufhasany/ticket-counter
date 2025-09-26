import React from 'react';

const TaskStatus = ({ inProgressTickets, onCompleteTask }) => {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Task Status</h2>
      
      {inProgressTickets.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-400 mb-2">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="text-gray-500 text-sm">No tickets in progress</p>
          <p className="text-gray-400 text-xs mt-1">Click on a ticket card to add it here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {inProgressTickets.map((ticket) => (
            <div key={ticket.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                {ticket.title}
              </h3>
              
              <div className="text-sm text-gray-600 mb-3">
                <span className="font-medium">Customer:</span> {ticket.customer}
              </div>
              
              <button
                onClick={() => onCompleteTask(ticket)}
                className="w-full btn btn-success bg-green-600 hover:bg-green-700 border-green-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                ✓ Complete Task
              </button>
            </div>
          ))}
        </div>
      )}
      
      {inProgressTickets.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600 text-center">
            <span className="font-medium">{inProgressTickets.length}</span> ticket(s) in progress
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskStatus;