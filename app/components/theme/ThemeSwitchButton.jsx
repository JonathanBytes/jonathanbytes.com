const ThemeSwitchButton = ({ children, label, isSelected, onClick }) => {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={isSelected}
      className="btn inline-flex size-8 items-center justify-center p-1 hover:bg-accent aria-pressed:bg-primary"
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default ThemeSwitchButton;
