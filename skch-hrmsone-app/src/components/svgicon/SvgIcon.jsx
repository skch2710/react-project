import { IconButton, Tooltip } from "@mui/material";
import { memo } from "react";

const SvgIcon = memo(
  ({
    Icon,
    tooltip,
    disabled = false,
    onClick,
    size = 16,
    color = "#08005c",
    disabledColor = "#BDBDBD",
    sx = {},
  }) => {
    return (
      <Tooltip title={tooltip || ""}>
        <span>
          <IconButton
            size="small"
            disabled={disabled}
            onClick={onClick}
            sx={{
              padding: "4px",
              color,
              "&.Mui-disabled": {
                color: disabledColor,
              },
              "& svg": {
                display: "block",
                width: size,
                height: size,
                fill: "currentColor",
              },
              "&:hover": {
                backgroundColor: "rgba(27, 173, 187, 0.10)",
              },
              ...sx,
            }}
          >
            <Icon aria-hidden="true" />
          </IconButton>
        </span>
      </Tooltip>
    );
  },
);

export default SvgIcon;
