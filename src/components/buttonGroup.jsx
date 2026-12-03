function ButtonGroup({ options, value, onChange }) {
  return (
    <div className="buttonGroup">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          disabled={option === value}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default ButtonGroup;
