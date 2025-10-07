import React from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    console.log(isOpen);
  };

  return (
    <header className={`bg-secondary text-gray-400 p-1`}>
      {
        <div className={`flex items-center justify-between`}>
          <Logo />

          <div className={`flex items-center md:hidden`}>
            <HamburgerMenuButton onClick={toggleMenu} isOpen={isOpen} />
          </div>
        </div>
      }
    </header>
  );
};

export default Header;

//logo component
const Logo = () => {
  return (
    <img
      src="./assets/images/logo/motto.png"
      alt="Logo"
      className="size-[5rem] shadow-md shadow-primary bg-white rounded-full ml-2 p-0 object-contain"
    />
  );
};

//hamburger menu button component
const HamburgerMenuButton = (props: {
  onClick: () => void;
  isOpen: boolean;
}) => {
  if (props.isOpen) {
    // Close icon
    return (
      <button
        className=" p-3 mr-2 shadow-md shadow-black focus:outline-none transition-all duration-500  bg-white font-extrabold rounded-full"
        onClick={props.onClick}
        aria-label="Close Menu"
      >
        X
      </button>
    );
  }
  // Hamburger icon
  return (
    <button
      className=" p-3 mr-2 focus:outline-none shadow-md shadow-black transition-all duration-500 bg-white rounded-full"
      onClick={props.onClick}
      aria-label="Menu"
    >
      <span className="block w-6 h-0.5 bg-gray-400 mb-1"></span>
      <span className="block w-6 h-0.5 bg-gray-400 mb-1"></span>
      <span className="block w-6 h-0.5 bg-gray-400"></span>
    </button>
  );
};
