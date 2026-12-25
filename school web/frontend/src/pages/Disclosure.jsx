import { motion } from "framer-motion";

import affiliation from "../assets/pdfs/affiliation.pdf";
import registration from "../assets/pdfs/registration.pdf";
import noc from "../assets/pdfs/noc.pdf";
import recognition from "../assets/pdfs/recognition.pdf";
import building from "../assets/pdfs/building-safety.pdf";
import fire from "../assets/pdfs/fire-safety.pdf";
import deo from "../assets/pdfs/deo.pdf";
import water from "../assets/pdfs/water.pdf";
import mpd from "../assets/pdfs/mpd-form.pdf";

import fee from "../assets/pdfs/fee-structure.pdf";
import junior from "../assets/pdfs/calendar-junior.pdf";
import senior from "../assets/pdfs/calendar-senior.pdf";
import exam from "../assets/pdfs/exam-calendar.pdf";
import management from "../assets/pdfs/management.pdf";
import pta from "../assets/pdfs/pta.pdf";
import result from "../assets/pdfs/board-result.pdf";

export default function Disclosure() {

  const general = [
    ["School Name","Sanskriti Public School"],
    ["Affiliation No.","531551"],
    ["School Code","41525"],
    ["Address","Village Khandra, P.O. Shera, Panipat, Haryana (132113)"],
    ["Principal","Ms. Jyoti Gehlawat (M.A, M.Ed)"],
    ["Email","spskhandra@gmail.com"],
    ["Contact","9050435037, 8396035037"]
  ];

  const staff = [
    ["Principal","1"],
    ["Total Teachers","28"],
    ["PGT","11"],
    ["TGT","5"],
    ["PRT","12"],
    ["PTI","1"],
    ["Section Ratio","1:1.5"],
    ["Special Educator","1"],
    ["Wellness Teacher","1"]
  ];

  const infra = [
    ["Campus Area","12473 sq mtr"],
    ["Classrooms","22 (1087 sq mtr)"],
    ["Labs","5 (276 sq mtr)"],
    ["Internet","Yes"],
    ["Girls Toilets","12"],
    ["Boys Toilets","15"],
    ["Staff Toilets","8"]
  ];

  const docs = [
    ["Affiliation Letter", affiliation],
    ["Registration Certificate", registration],
    ["NOC", noc],
    ["Recognition Certificate", recognition],
    ["Building Safety", building],
    ["Fire Safety", fire],
    ["DEO Certificate", deo],
    ["Water & Sanitation", water],
    ["Mandatory Disclosure Form", mpd]
  ];

  const academics = [
    ["Fee Structure", fee],
    ["Academic Calendar (Junior)", junior],
    ["Academic Calendar (Senior)", senior],
    ["Exam Calendar", exam],
    ["Management Committee", management],
    ["Parents Teacher Association", pta],
    ["Board Result", result]
  ];

  const Card = ({ title, data }) => (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white shadow-lg rounded-xl p-6"
    >
      <h3 className="text-xl font-bold text-[#1E40AF] mb-4">{title}</h3>
      <div className="space-y-3">
        {data.map((item, i)=>(
          <div key={i} className="flex justify-between border-b pb-2">
            <span className="font-medium">{item[0]}</span>
            <span className="text-gray-600">{item[1]}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className="bg-[#F8FAFC] min-h-screen">

      {/* Header */}
      <div className="bg-[#0F172A] py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Mandatory Public Disclosure</h1>
        <p className="text-[#FACC15]">Sanskriti Public School, Khandra</p>
      </div>

      {/* Top Info */}
      <div className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-2 gap-10">
        <Card title="General Information" data={general} />
        <Card title="Staff (Teaching)" data={staff} />
      </div>

      {/* Infrastructure */}
      <div className="max-w-7xl mx-auto px-8 pb-16">
        <Card title="School Infrastructure" data={infra} />
      </div>

      {/* Documents */}
      <div className="max-w-7xl mx-auto px-8 pb-16">
        <h2 className="text-2xl font-bold text-[#1E40AF] mb-6">Documents</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {docs.map((d,i)=>(
            <motion.a
              key={i}
              href={d[1]}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-5 rounded-xl shadow hover:shadow-xl border-l-8 border-[#FACC15]"
            >
              📄 {d[0]}
            </motion.a>
          ))}
        </div>
      </div>

      {/* Academics */}
      <div className="max-w-7xl mx-auto px-8 pb-20">
        <h2 className="text-2xl font-bold text-[#1E40AF] mb-6">Result & Academics</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {academics.map((d,i)=>(
            <motion.a
              key={i}
              href={d[1]}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.07 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#1E40AF] text-white p-5 rounded-xl shadow hover:bg-blue-900"
            >
              📑 {d[0]}
            </motion.a>
          ))}
        </div>
      </div>

    </div>
  );
}
