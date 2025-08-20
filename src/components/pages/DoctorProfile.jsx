
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import { findDoctor } from "../../data/mock";



export default function DoctorProfile(){
const { id } = useParams();
const d = findDoctor(id) || { name:"Unknown", id, specialty:"-", phone:"-", rating:"-" };


return (
<div className="page">
<Helmet>
<title>{d.name} – Doctor Profile</title>
<meta name="description" content={`Doctor profile for ${d.name}, ${d.specialty}`} />
</Helmet>
<div className="grid grid-2">
<div className="card">
<h3>Doctor</h3>
<div style={{display:"grid", gap:8}}>
<div><strong>Name:</strong> {d.name}</div>
<div><strong>ID:</strong> {d.id}</div>
<div><strong>Specialty:</strong> {d.specialty}</div>
<div><strong>Phone:</strong> {d.phone}</div>
<div><strong>Rating:</strong> {d.rating}</div>
</div>
</div>
<div className="card">
<h3>Schedule</h3>
<p style={{color:"#9fb0c9"}}>Demo schedule – connect to backend to power real availability.</p>
</div>
</div>
</div>
);
}