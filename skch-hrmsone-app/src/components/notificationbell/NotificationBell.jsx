import NotificationsIcon from "@mui/icons-material/Notifications";
import Badge from "@mui/material/Badge";
import IconButton from "@mui/material/IconButton";
import { keyframes } from "@mui/material/styles";
import { memo } from "react";

// Define keyframes outside the component
const ring = keyframes`
  0%, 100% { transform: rotate(0deg); }
  15% { transform: rotate(12deg); }
  30% { transform: rotate(-12deg); }
  45% { transform: rotate(8deg); }
  60% { transform: rotate(-8deg); }
  75% { transform: rotate(4deg); }
  90% { transform: rotate(-4deg); }
`;

const NotificationBell = memo(({ notificationCount = 0, onClick }) => {
  console.log(">>> Rendered Bell");

  return (
    <IconButton
      color="inherit"
      onClick={onClick}
      aria-label={`Notifications, ${notificationCount} unread`}
    >
      <Badge
        badgeContent={notificationCount}
        color="warning"
        invisible={notificationCount === 0}
        max={99}
        sx={{
          "& .MuiBadge-badge": {
            fontSize: "0.75rem",
            minWidth: 20,
            height: 20,
            fontWeight: 600,
          },
        }}
      >
        <NotificationsIcon
          sx={{
            fontSize: 30,
            transformOrigin: "top center",
            animation:
              notificationCount > 0
                ? `${ring} 4s ease-in-out infinite`
                : "none",

            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
            },
          }}
        />
      </Badge>
    </IconButton>
  );
});

export default NotificationBell;
