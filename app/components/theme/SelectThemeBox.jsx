const SelectThemeBox = ({ value, onChange }) => {
  return (
    <select
      aria-label="Paleta de colores"
      value={value}
      onChange={onChange}
      className="btn h-8 cursor-pointer px-2 text-center"
    >
      <option value="gruvbox">Gruvbox &#x1F39E;</option>
      <option value="catppuccin">Catppuccin &#x1F431;</option>
    </select>
  );
};

export default SelectThemeBox;
