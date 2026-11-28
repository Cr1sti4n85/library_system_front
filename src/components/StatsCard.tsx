import { Card, CardContent } from "@mui/material";

type Props = {
  bgColor: string;
  icon: React.ReactNode;
  value: string;
  title: string;
  subtitle: string;
  textColor: string;
};

const StatsCard = ({
  bgColor,
  icon,
  value,
  title,
  subtitle,
  textColor,
}: Props) => {
  return (
    <Card>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-lg ${bgColor}`}>{icon}</div>
          <span className={`text-3xl font-bold ${textColor}`}>{value}</span>
        </div>
        <p className="text-gray-700 font-semibold mb-1">{title}</p>
        <p className="text-gray-500">{subtitle}</p>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
