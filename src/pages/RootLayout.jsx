import { Outlet } from "react-router-dom";
import Nav from "../components/Nav";

const RootLayout = () => {
  return (
    <>
      <div>
        <Nav></Nav>
      </div>
      <div>
        <Outlet></Outlet>
      </div>
    </>
  );
};

export default RootLayout;
