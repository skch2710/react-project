import TwoGridDataHandle from "./pages/employee/TwoGridDataHandle";
import { employeeColumns, employeeRows } from "./pages/employee/employeeHelper";
import EmployeePage from "./pages/employee/EmployeePage";
import NotificationBell from "./components/notificationbell/NotificationBell";
import { Accordion } from "@mui/material";
import AccordionExpand from "./components/accordionexpand/AccordionExpand";
import SettingsIcon from "./components/svgicon/icons/SettingsIcon";
import SvgIcon from "./components/svgicon/SvgIcon";

const App = () => {
  const notificationCount = 120;

  const handleNotificationClick = () => {
    console.log("Notification clicked");
  };
  return (
    <div>
      <AccordionExpand summary="Accordion Summary">
        <p>Accordion Details</p>
      </AccordionExpand>

      <SvgIcon
        Icon={SettingsIcon}
        tooltip="Settings"
        onClick={() => console.log("Settings clicked")}
        disabled={false}
      />
    </div>
  );
};

export default App;
