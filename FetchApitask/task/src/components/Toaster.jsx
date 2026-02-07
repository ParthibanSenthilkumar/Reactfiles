import React from "react";
import { ToastContainer, toast, Bounce } from "react-toastify";

export const successToast = () => {
  toast.success("product loaded Successfully");
};
export const errorToast = () => {
  toast.error("Data Not Found");
};
export const warningToast = () => {
  toast.warning("something Went worng");
};
const Toaster = () => {
  return (
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      transition={Bounce}
    />
  );
};

export default Toaster;
