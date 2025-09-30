import {H3} from "h3";

const routes = new H3();
routes.use("/hello", (event) => {console.log(event)});
routes.get("/hello", () => new Response("world"));

export default routes;
