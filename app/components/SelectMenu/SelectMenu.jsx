import styles from "./selectMenu.module.css";

const SORT_OPTIONS = [
  ["recent", "Más reciente primero"],
  ["old", "Más antiguo primero"],
  ["titleAscending", "Título (A-Z)"],
  ["titleDescending", "Título (Z-A)"],
  ["categoriesAscending", "Categorías (A-Z)"],
  ["categoriesDescending", "Categorías (Z-A)"],
];

const SelectMenu = ({ value, onChange }) => {
  return (
    <div className={styles.customSelect}>
      <select
        aria-label="Ordenar posts"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${styles.select} btn w-full cursor-pointer appearance-none py-2 pr-8 pl-2 text-sm`}
      >
        {SORT_OPTIONS.map(([optionValue, label]) => (
          <option key={optionValue} value={optionValue}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectMenu;
