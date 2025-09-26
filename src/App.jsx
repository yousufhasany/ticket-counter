import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

// Components & Hooks
import MainLayout from './components/MainLayout';
import { useTicketManager } from './hooks/useTicketManager';

function App() {
  const {
    tickets,
    inProgressTickets,
    resolvedTickets,
    handleAddToProgress,
    handleCompleteTask,
    handleRemoveResolved
  } = useTicketManager();

  return (
    <>
      <MainLayout 
        tickets={tickets}
        inProgressTickets={inProgressTickets}
        resolvedTickets={resolvedTickets}
        onAddToProgress={handleAddToProgress}
        onCompleteTask={handleCompleteTask}
        onRemoveResolved={handleRemoveResolved}
      />
      
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}

export default App;
