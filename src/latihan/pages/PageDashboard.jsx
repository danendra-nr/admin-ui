import React, { useState } from "react";
import TemplateMain from "../templates/TemplateMain";
import AtomCard from "../atoms/AtomCard";
import DotsMobileStepper from "../atoms/DotsMobileStepper";
import BarsDataset from "../atoms/BarsDataset";

const data = [
    { id: 1, desc: "Universitas" },
    { id: 2, desc: "Dian" },
    { id: 3, desc: "Nuswantoro" },
];

const daftar = [
    "Teknik Informatika",
    "Sistem Informasi",
    "Desain Komunikasi Visual",
    "Ilmu Komunikasi",
];

const dataset = [
    {
        london: 59,
        paris: 57,
        newYork: 86,
        seoul: 21,
        month: "Jan",
    },
    {
        london: 50,
        paris: 52,
        newYork: 78,
        seoul: 28,
        month: "Feb",
    },
    {
        london: 47,
        paris: 53,
        newYork: 106,
        seoul: 41,
        month: "Mar",
    },
    {
        london: 54,
        paris: 56,
        newYork: 92,
        seoul: 73,
        month: "Apr",
    },
    {
        london: 57,
        paris: 69,
        newYork: 92,
        seoul: 99,
        month: "May",
    },
    {
        london: 60,
        paris: 63,
        newYork: 103,
        seoul: 144,
        month: "June",
    },
];

const PageDashboard = () => {
    const [selectedData, setSelectedData] = useState(null);

    return (
        <TemplateMain>
            <div className="grid gap-6 sm:grid-cols-12">
                <AtomCard className="sm:col-span-4 sm:row-span-2 bg-white">
                    <div className="flex gap-2">
                        {data.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setSelectedData(item)}
                                className={`text-white px-4 py-2 rounded-full
                  ${selectedData?.id === item.id ? "bg-primary" : "bg-black"}`}
                            >
                                Tombol {item.id}
                            </button>
                        ))}
                    </div>

                    <div className="mt-4">
                        <div className="bg-gray-100 p-4 rounded">
                            <p>{selectedData ? selectedData.desc : "Silakan klik tombol"}</p>
                        </div>
                    </div>
                </AtomCard>
                <AtomCard className="sm:col-span-4 bg-white">
                    <DotsMobileStepper data={daftar} />
                </AtomCard>
                <AtomCard className="sm:col-span-4 bg-white">Dashboard 3</AtomCard>
                <AtomCard className="sm:col-span-8 bg-white">
                    <BarsDataset data={dataset} />
                </AtomCard>
            </div>
        </TemplateMain>
    );
};

export default PageDashboard;
