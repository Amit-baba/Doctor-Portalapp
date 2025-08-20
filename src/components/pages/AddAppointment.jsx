
import { Helmet } from "react-helmet";
import { doctors } from "../../data/mock";
import { patients } from "../../data/mock";



export default function AddAppointment(){
return (
<div className="page">
<Helmet>
<title>New Appointment – Doctor Portal</title>
<meta name="description" content="Create a new appointment" />
</Helmet>
<div className="card">
<h3>New Appointment</h3>
<form className="form-grid" onSubmit={(e)=> { e.preventDefault(); alert("Demo only – no backend"); }}>
<div>
<label>Patient</label>
<select defaultValue="">
<option value="" disabled>Select patient</option>
{patients.map(p => (
  <option key={p.id} value={p.id}>{p.name}</option>
))}

</select>
</div>
<div>
<label>Doctor</label>
<select defaultValue="">
<option value="" disabled>Select doctor</option>
{doctors.map(d => (
  <option key={d.id} value={d.id}>
    {d.name} – {d.specialty}
  </option>
))}
</select>
</div>
<div>
<label>Date</label>
<input className="input" type="date" />
</div>
<div>
<label>Time</label>
<input className="input" type="time" />
</div>
<div style={{gridColumn:"1/-1", display:"flex", gap:10}}>
<button className="btn" type="submit">Create</button>
<button className="btn ghost" type="reset">Reset</button>
</div>
</form>
</div>
</div>
);
}