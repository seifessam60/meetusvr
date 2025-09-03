import React from "react";

function FormController({ icon, type, placeholder, alt, value, onChange }) {
  return (
    <div
      className="
        w-full h-[57px]
        flex items-center
        rounded-lg
        border border-[#FFFFFF]
        bg-[#FFFFFF]
        px-4 gap-3
      "
    >
      <img src={icon} alt={alt} className="w-6 h-6 object-contain" />

      <input
        type={type}
        placeholder={placeholder}
        className="
          flex-1
          bg-transparent
          outline-none
          text-[#62626B]
          placeholder-[#62626B]
        "
        onChange={onChange}
        value={value}
      />
    </div>
  );
}

export default FormController;
