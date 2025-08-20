
import { Helmet } from "react-helmet";
export default function Settings(){
return (
<div className="page">
<Helmet>
<title>Settings – Doctor Portal</title>
<meta name="description" content="Update profile, preferences and security" />
</Helmet>
<div className="card">
<h3>Profile</h3>
<div className="form-grid">
<div>
<label>Full Name</label>
<input className="input" placeholder="Dr. John Doe" />
</div>
<div>
<label>Email</label>
<input className="input" placeholder="doctor@example.com" />
</div>
<div>
<label>Phone</label>
<input className="input" placeholder="+91 90000 00000" />
</div>
<div>
<label>Timezone</label>
<select>
<option>Asia/Kolkata (IST)</option>
<option>UTC</option>
</select>
</div>
<div style={{gridColumn:"1/-1"}}>
<button className="btn">Save Changes</button>
</div>
</div>
</div>


<div className="card" style={{marginTop:14}}>
<h3>Security</h3>
<button className="btn ghost">Change Password</button>
</div>
</div>
);
}