import {
  AccessAlarm,
  Book,
  Block,
  CheckCircle,
  Gavel,
  HourglassBottom,
  Payment,
  ReportProblem,
  Report,
} from "@mui/icons-material";
import { CircularProgress, Divider } from "@mui/material";
import { formatDate } from "../../../utils/formatDate";
import type { FineDTO, FineStatus, FineType } from "../../../types/fine";

const statusStyles: Record<
  FineStatus,
  { gradient: string; text: string; label: string }
> = {
  PENDING: {
    gradient: "from-yellow-100 to-amber-100",
    text: "text-amber-700",
    label: "Pendiente",
  },
  PAID: {
    gradient: "from-green-100 to-emerald-100",
    text: "text-green-700",
    label: "Pagada",
  },
  WAIVED: {
    gradient: "from-gray-100 to-slate-100",
    text: "text-gray-600",
    label: "Cancelada",
  },
};

const typeLabels: Record<FineType, string> = {
  OVERDUE: "Entrega tardía",
  DAMAGE: "Daño al libro",
  LOSS: "Pérdida del libro",
};

const getStatusIcon = (status: FineStatus) => {
  const iconClass = "w-5 h-5";
  const icons = {
    PENDING: <HourglassBottom className={iconClass} />,
    PAID: <CheckCircle className={iconClass} />,
    WAIVED: <Block className={iconClass} />,
  };
  return icons[status];
};

const getTypeIcon = (type: FineType) => {
  const iconClass = "w-4 h-4";
  const icons = {
    OVERDUE: <AccessAlarm className={iconClass} />,
    DAMAGE: <ReportProblem className={iconClass} />,
    LOSS: <Report className={iconClass} />,
  };
  return icons[type];
};

const formatAmount = (amount: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(amount);

type FineCardProps = {
  fine: FineDTO;
  onPay?: (fine: FineDTO) => void;
  isPending?: boolean;
};

const FineCard = ({ fine, onPay, isPending }: FineCardProps) => {
  const style = statusStyles[fine.status];

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100">
      {/* status banner */}
      <div
        className={`bg-linear-to-r ${style.gradient} p-4 px-4 py-3 flex items-center justify-between`}
      >
        <div className="flex items-center gap-2">
          <span className={style.text}>{getStatusIcon(fine.status)}</span>
          <span
            className={`${style.text} font-bold text-sm uppercase tracking-wider`}
          >
            {style.label}
          </span>
        </div>
        <span className="flex items-center gap-1 text-xs font-semibold text-gray-600 uppercase">
          {getTypeIcon(fine.type)}
          {typeLabels[fine.type]}
        </span>
      </div>

      <div className="p-6">
        {/* book header */}
        <div className="mb-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 rounded-lg bg-linear-to-br from-indigo-500 to-purple-600 shadow-lg">
              <Book className="w-6 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Id del préstamo
              </p>
              <h3 className="text-lg font-bold text-gray-900">
                #{fine.bookLoanId}
              </h3>
            </div>
          </div>
          {fine.bookTitle && (
            <p className="text-gray-700 font-medium">{fine.bookTitle}</p>
          )}
          {fine.bookIsbn && (
            <p className="text-xs text-gray-500">ISBN: {fine.bookIsbn}</p>
          )}
        </div>

        <Divider />

        {/* Amount */}
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xs font-semibold text-gray-500 uppercase">Monto</p>
          <p className="text-2xl font-extrabold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {formatAmount(fine.amount)}
          </p>
        </div>

        {fine.reason && (
          <p className="mt-2 text-sm text-gray-600">{fine.reason}</p>
        )}

        {/* Timeline */}
        <div className="space-y-3 mt-4">
          <div className="flex items-start gap-2">
            <Gavel className="w-4 h-4 text-gray-400 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Generada
              </p>
              <p className="text-sm font-semibold text-gray-700">
                {formatDate(fine.createdAt)}
              </p>
            </div>
          </div>

          {fine.paidAt && (
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-green-600 uppercase">
                  Pagada
                </p>
                <p className="text-sm font-semibold text-green-700">
                  {formatDate(fine.paidAt)}
                </p>
              </div>
            </div>
          )}

          {fine.waivedAt && (
            <div className="flex items-start gap-2">
              <Block className="w-4 h-4 text-blue-500 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-blue-600 uppercase">
                  Condonada
                </p>
                <p className="text-sm font-semibold text-blue-700">
                  {formatDate(fine.waivedAt)}
                </p>
                {fine.waiverReason && (
                  <p className="text-xs text-gray-500">{fine.waiverReason}</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Pay button */}
        {fine.status === "PENDING" && onPay && (
          <button
            onClick={() => onPay(fine)}
            className="mt-5 w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            {isPending ? (
              <CircularProgress sx={{ color: "#efeff5" }} size={"1.25rem"} />
            ) : (
              <>
                <Payment className="w-5 h-5" />
                "Pagar multa"
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default FineCard;
