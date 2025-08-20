
import { Helmet } from "react-helmet";


export default function Login(){
return (
<div className="page" style={{maxWidth:420, margin:"10vh auto"}}>
<Helmet>
<title>Login – Doctor Portal</title>
<meta name="description" content="Secure login for doctors and staff" />
</Helmet>
<div className="card">
<h3>Welcome Back</h3>
<div style={{display:"grid", gap:12}}>
<input className="input" placeholder="Email" />
<input className="input" placeholder="Password" type="password" />
<button className="btn">Login</button>
</div>
</div>
</div>
);
}