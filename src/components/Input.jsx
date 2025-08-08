// const Input = ({ label, type = "text", placeholder, name }) => (
//   <div className="mb-4">
//     <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
//     <input
//       type={type}
//       name={name}
//       placeholder={placeholder}
//       className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//     />
//   </div>
// );

// export default Input;


const Input = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  autocomplete = "on",
}) => {
  return (
    <div className="mb-4">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autocomplete}
        className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};

export default Input;
