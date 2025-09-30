import {H3, serve} from "h3";
import otherRoutes from "./other.js";

const app = new H3();
app.mount("/api", otherRoutes);
serve(app);

export default app;