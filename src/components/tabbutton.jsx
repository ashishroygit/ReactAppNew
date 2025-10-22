function TabButton({children}) {
  return(
    <button className={isSelected ? 'active' : ''} {...props}>
      {children}
    </button>
  );
}

export default TabButton;