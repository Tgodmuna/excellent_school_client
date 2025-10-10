import { Link } from 'react-router-dom';

const NavLink = ({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) => {
  return (
    <Link
      to={to}
      className="hover:text-primary transition-colors duration-300 relative group"
    >
      {children}
      <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
    </Link>
  );
};

export default NavLink;
