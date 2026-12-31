import {
  CancelOutlined,
  CheckCircle,
  HourglassBottom,
} from "@mui/icons-material";
import type { FineStatus } from "../../types/fine";

type FineTabs = {
  label: string;
  icon: React.JSX.Element;
  status: FineStatus;
};

export const fineTabs: FineTabs[] = [
  {
    label: "Pendientes",
    icon: <HourglassBottom className="w-5 h-5" />,
    status: "PENDING",
  },
  {
    label: "Pagadas",
    icon: <CheckCircle className="w-5 h-5" />,
    status: "PAID",
  },
  {
    label: "Canceladas",
    icon: <CancelOutlined className="w-5 h-5" />,
    status: "WAIVED",
  },
];
