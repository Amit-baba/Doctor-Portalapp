
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import { findPatient } from "../../data/mock";


export default function PatientProfile(){
const { id } = useParams();
const p = findPatient(id) || { name:"Unknown", id, age:"-", gender:"-", phone:"-", lastVisit:"-" };


return (
<div className="page">
<Helmet>
<title>{p.name} – Patient Profile</title>
<meta name="description" content={`Medical profile and recent visits for ${p.name}`} />
</Helmet>
<div className="grid grid-2">
<div className="card">
<h3>Patient</h3>
<div style={{display:"grid", gap:8}}>
<div><strong>Name:</strong> {p.name}</div>
<div><strong>ID:</strong> {p.id}</div>
<div><strong>Age:</strong> {p.age}</div>
<div><strong>Gender:</strong> {p.gender}</div>
<div><strong>Phone:</strong> {p.phone}</div>
<div><strong>Last Visit:</strong> {p.lastVisit}</div>
</div>
</div>
<div className="card">
<h3>Notes</h3>
<p style={{color:"#9fb0c9"}}>No backend connected. This is placeholder content for notes, diagnoses, prescriptions, and test results.</p>
</div>
</div>
</div>
);
}