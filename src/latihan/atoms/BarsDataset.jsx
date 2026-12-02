import { BarChart } from "@mui/x-charts/BarChart";

function valueFormatter(value) {
    return `${value}mm`;
}

const chartSetting = {
    yAxis: [
        {
            label: "rainfall (mm)",
            width: 60,
        },
    ],
    height: 300,
};

export default function BarsDataset(props) {
    const { data } = props;

    return (
        <BarChart
            dataset={data}
            xAxis={[{ dataKey: "month" }]}
            series={[
                { dataKey: "london", label: "London", valueFormatter, color: "#EBFAF8" },
                { dataKey: "paris", label: "Paris", valueFormatter, color: "#A2E7E0" },
                { dataKey: "newYork", label: "New York", valueFormatter, color: "#59D4C8" },
                { dataKey: "seoul", label: "Seoul", valueFormatter, color: "#299D91" },
            ]}
            {...chartSetting}
        />
    );
}
