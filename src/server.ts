import express from "express";
import cors from "cors";
import { PORT } from "../env";
import { router } from "./routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use(router);

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
