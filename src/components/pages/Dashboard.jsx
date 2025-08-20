
import { Helmet } from "react-helmet";
import Card from "../Card";
import { patients } from "../../data/mock";
import { appointments } from "../../data/mock";
import { doctors } from "../../data/mock";

export default function Dashboard(){
const today = new Date().toISOString().slice(0,10);
const todaysAppointments = appointments.filter(a => a.date === today);


return (
<div className="page">
<Helmet>
<title>Dashboard – Doctor Portal</title>
<meta name="description" content="Overview of patients, appointments and doctors" />
</Helmet>
<div className="grid grid-3">
<Card
  title="Total Patients"
  kpi={patients.length}
  footer={<span className="badge ok">+5 new</span>}
/>
<Card title="Appointments Today" kpi={todaysAppointments.length} footer={<span className="badge warn">2 pending</span>} />
<Card title="Doctors" kpi={doctors.length} footer={<span className="badge ok">All active</span>} />
</div>


<div className="grid grid-2" style={{marginTop:14}}>
<Card title="Quick Actions">
<div style={{display:"flex", gap:10, flexWrap:"wrap"}}>
<a className="btn" href="/add-appointment">+ New Appointment</a>
<a className="btn ghost" href="/patients">View Patients</a>
<a className="btn ghost" href="/doctors">View Doctors</a>
</div>
</Card>
<Card title="System Health" footer={<span className="badge ok">Operational</span>}>
<p style={{color:"#9fb0c9"}}>All services responding under 200ms.</p>
</Card>
</div>
</div>
);
}