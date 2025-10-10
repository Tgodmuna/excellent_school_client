import { Link } from "react-router-dom";

const MobileLink = ({
  to,
  onClick,
  children,
}: {
  to: string;
  onClick: () => void;
  children: React.ReactNode;
}) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="hover:text-primary transition-colors duration-300"
    >
      {children}
    </Link>
  );
};
export default MobileLink;
