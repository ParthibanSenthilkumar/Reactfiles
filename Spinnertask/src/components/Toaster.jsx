  import React from 'react';

  import { ToastContainer, toast,Bounce } from 'react-toastify';

const Toaster = () => {

  const successToast = () => {
    toast.success("Success message");
  };

  const errorToast = () => {
    toast.error("Error message ");
  };
  const warningToast=()=>{
    toast.warning("warning Message")
  }

  return (
    <>
      <div className="app-toast">
        <h3>Welcome ..... </h3>

        <button
          className="btn btn-success my-2"
          onClick={successToast}
        >
          Success
        </button>

        <button
          className="btn btn-danger my-2"
          onClick={errorToast}
        >
          Error
        </button>
        <button class="btn btn-warning" onClick={warningToast}>warning </button>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
        transition={Bounce}
      />
    </>
  );
};

export default Toaster;
