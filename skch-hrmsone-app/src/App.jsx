import TwoGridDataHandle from "./pages/employee/TwoGridDataHandle";
import { employeeColumns, employeeRows } from "./pages/employee/employeeHelper";
import EmployeePage from "./pages/employee/EmployeePage";
import NotificationBell from "./components/notificationbell/NotificationBell";

const App = () => {
  const notificationCount = 120;

  const handleNotificationClick = () => {
    console.log("Notification clicked");
  };
  return (
    <div>
      <TwoGridDataHandle rows={employeeRows} columns={employeeColumns} />
      {/* <EmployeePage /> */}
      <NotificationBell
        notificationCount={notificationCount}
        onClick={handleNotificationClick}
      />
    </div>
  );
};

export default App;
