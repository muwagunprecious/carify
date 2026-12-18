import {isAdmin} from "../../lib/auth";import {AdminLogin,AdminPanel} from "../../components/admin-panel";
export const dynamic="force-dynamic";
export default async function AdminPage(){return await isAdmin()?<AdminPanel/>:<AdminLogin/>}
