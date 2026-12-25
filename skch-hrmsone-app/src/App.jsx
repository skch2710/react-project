import TwoGridDataHandle from "./pages/employee/TwoGridDataHandle";
import { employeeColumns, employeeRows } from "./pages/employee/employeeHelper";
import EmployeePage from "./pages/employee/EmployeePage";
import NotificationBell from "./components/notificationbell/NotificationBell";
import { Accordion } from "@mui/material";
import AccordionExpand from "./components/accordionexpand/AccordionExpand";
import SettingsIcon from "./components/svgicon/icons/SettingsIcon";
import SvgIcon from "./components/svgicon/SvgIcon";
import Login from "./pages/Auth/Login/Login";

const App = () => {
  return (
    <div>
      <Login />
    </div>
  );
};

export default App;
