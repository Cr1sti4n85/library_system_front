import { Chip } from "@mui/material";

const GetStatusChip = ({ status }: { status: string }) => {
  const configs = {
    CHECKED_OUT: { label: "Realizado", color: "success" },
    OVERDUE: { label: "Vencido", color: "warning" },
    LOST: { label: "Extraviado", color: "warning" },
    DAMAGED: { label: "Dañado", color: "warning" },
    RETURNED: { label: "Devuelto", color: "success" },

    PENDING: { label: "Pendiente", color: "warning" },
  } as const;

  const config = configs[status as keyof typeof configs] || {
    label: status,
    color: "default",
  };
  return <Chip label={config.label} color={config.color} size="small" />;
};

export default GetStatusChip;
