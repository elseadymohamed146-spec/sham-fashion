import mod from "../../api/login.js";
import { cf } from "../_cf.js";
export const onRequest = cf(mod.handler);
