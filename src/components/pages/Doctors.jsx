
import { Helmet } from "react-helmet";
import Table from "../Table";
import { doctors } from "../../data/mock";
import { useNavigate } from "react-router-dom";


export default function Doctor(){
const nav = useNavigate();
const columns = [
{ key:"id", label:"ID" },
{ key:"name", label:"Name" },
{ key:"specialty", label:"Specialty" },
{ key:"phone", label:"Phone" },
{ key:"rating", label:"Rating" },
];


return (
<div className="page">
<Helmet>
<title>Doctors – Doctor Portal</title>
<meta name="description" content="View doctors and specialties" />
</Helmet>
<div style={{display:"flex", justifyContent:"space-between", marginBottom:12}}>
<h2>Doctors</h2>
<input className="input" style={{maxWidth:260}} placeholder="Search doctor…"/>
</div>
<Table columns={columns} data={doctors} rowLink={(row)=> nav(`/doctor/${row.id}`)} />
</div>
);
}