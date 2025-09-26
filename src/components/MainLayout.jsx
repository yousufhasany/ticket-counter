import React from 'react';
import Navbar from './Navbar';
import Banner from './Banner';
import TicketCard from './TicketCard';
import TaskStatus from './TaskStatus';
import Footer from './Footer';

const MainLayout = ({ 
  tickets, 
  inProgressTickets, 
  resolvedTickets, 
  onAddToProgress, 
  onCompleteTask,
  onRemoveResolved 
}) => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Main content area with background image */}
      <div 
        className="min-h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/vector2.png')"
        }}
      >
        <Banner 
          inProgressCount={inProgressTickets.length}
          resolvedCount={resolvedTickets.length}
        />
        
        <main className="max-w-7xl mx-auto py-8 px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Side - Ticket Cards */}
            <div className="lg:col-span-3">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Customer Tickets</h2>
                <p className="text-gray-600">Click on any ticket to add it to your task status</p>
              </div>
              
              {tickets.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <svg className="w-20 h-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">All tickets completed!</h3>
                  <p className="text-gray-500">Great job! All customer tickets have been resolved.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tickets.map((ticket) => (
                    <TicketCard 
                      key={ticket.id} 
                      ticket={ticket}
                      onAddToProgress={onAddToProgress}
                    />
                  ))}
                </div>
              )}
            </div>
            
            {/* Right Side - Task Status */}
            <div className="lg:col-span-1">
              <div className="sticky top-4">
                <TaskStatus 
                  inProgressTickets={inProgressTickets}
                  onCompleteTask={onCompleteTask}
                />
              
                {/* Resolved Tickets under Task Status */}
                {resolvedTickets.length > 0 && (
                  <div className="mt-8">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Resolved Task</h3>
                    <div className="space-y-3">
                      {resolvedTickets.map((ticket) => (
                        <div key={ticket.id} className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="mb-2">
                            <h4 className="font-semibold text-gray-800 text-sm line-clamp-2">
                              {ticket.title}
                            </h4>
                          </div>
                          <div className="text-xs text-gray-600 mb-2">
                            <div>Customer: {ticket.customer}</div>
                            <div>Resolved: {new Date(ticket.resolvedAt).toLocaleDateString()}</div>
                          </div>
                          <div className="flex justify-between items-center">
                            <button
                              onClick={() => onRemoveResolved(ticket.id)}
                              className="text-xs text-blue-500 hover:text-blue-700 transition-colors underline"
                            >
                              Click to remove
                            </button>
                            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                              ✓ Resolved
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default MainLayout;