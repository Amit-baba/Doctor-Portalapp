
import { Helmet } from "react-helmet";
import Card from "../Card";




export default function Reports(){
return (
<div className="page">
<Helmet>
<title>Reports – Doctor Portal</title>
<meta name="description" content="KPIs and simple charts (static demo)" />
</Helmet>
<div className="grid grid-3">
<Card title="Monthly Patients" kpi={"1,248"} footer={<span className="badge ok">+3.2%</span>} />
<Card title="No-show Rate" kpi={"4.5%"} footer={<span className="badge bad">-1.1% MoM</span>} />
<Card title="Revenue" kpi={"₹12.4L"} footer={<span className="badge ok">+5.4%</span>} />
</div>
<div className="grid grid-2" style={{marginTop:14}}>
<Card title="Trends">
<p style={{color:"#9fb0c9"}}>This is a static demo. You can integrate Recharts/Chart.js later.</p>
</Card>
<Card title="Export">
<button className="btn">Download CSV</button>
</Card>
</div>
</div>
);
}