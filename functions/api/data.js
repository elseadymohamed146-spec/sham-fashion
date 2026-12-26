import mod from "../../api/data.js";
import { cf } from "../_cf.js";
export const onRequest = cf(mod.handler);
