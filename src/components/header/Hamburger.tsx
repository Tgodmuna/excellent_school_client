const HamburgerMenuButton = ({
  onClick,
  isOpen,
}: {
  onClick: () => void;
  isOpen: boolean;
}) => (
  <button
    className="p-3 bg-white rounded-full shadow-lg transition-all duration-300"
    onClick={onClick}
    aria-label="Toggle Menu"
  >
    {isOpen ? (
      <span className="text-xl font-bold text-secondary">✕</span>
    ) : (
      <>
        <span className="block w-6 h-0.5 bg-secondary mb-1"></span>
        <span className="block w-6 h-0.5 bg-secondary mb-1"></span>
        <span className="block w-6 h-0.5 bg-secondary"></span>
      </>
    )}
  </button>
);
export default HamburgerMenuButton;