// const Button = ({ children, onClick, className = "", type = "button" }) => (
//   <button
//     type={type}
//     onClick={onClick}
//     className={`w-full py-2 px-4 rounded-md font-semibold ${className}`}
//   >
//     {children}
//   </button>
// );

// export default Button;


const Button = ({ children, className = "", ...props }) => {
  return (
    <button
      className={`w-full px-4 py-2 rounded-md font-semibold ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
