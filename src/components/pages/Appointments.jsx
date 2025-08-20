
import { Helmet } from "react-helmet";
import Table from "../Table";
import { appointments } from "../../data/mock";
import { findPatient } from "../../data/mock";
import { findDoctor } from "../../data/mock";



export default function Appointments(){
const columns = [
{ key:"id", label:"ID" },
{ key:"patientId", label:"Patient", render: (v)=> findPatient(v)?.name || v },
{ key:"doctorId", label:"Doctor", render: (v)=> findDoctor(v)?.name || v },
{ key:"date", label:"Date" },
{ key:"time", label:"Time" },
{ key:"status", label:"Status" },
];


return (
<div className="page">
<Helmet>
<title>Appointments – Doctor Portal</title>
<meta name="description" content="View and manage appointments" />
</Helmet>
<div style={{display:"flex", justifyContent:"space-between", marginBottom:12}}>
<h2>Appointments</h2>
<a className="btn" href="/add-appointment">+ Add Appointment</a>
</div>
<Table columns={columns} data={appointments} />
</div>
);
}