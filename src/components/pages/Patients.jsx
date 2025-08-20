
import { Helmet } from "react-helmet";
import Table from "../Table";
import { patients } from "../../data/mock";
import { useNavigate } from "react-router-dom";


export default function Patients(){
const nav = useNavigate();
const columns = [
{ key:"id", label:"ID" },
{ key:"name", label:"Name" },
{ key:"age", label:"Age" },
{ key:"gender", label:"Gender" },
{ key:"phone", label:"Phone" },
{ key:"lastVisit", label:"Last Visit" },
];


return (
<div className="page">
<Helmet>
<title>Patients – Doctor Portal</title>
<meta name="description" content="Manage and view all registered patients" />
</Helmet>
<div style={{display:"flex", justifyContent:"space-between", marginBottom:12}}>
<h2>Patients</h2>
<input className="input" style={{maxWidth:260}} placeholder="Search by name…"/>
</div>
<Table columns={columns} data={patients} rowLink={(row)=> nav(`/patient/${row.id}`)} />
</div>
);
}